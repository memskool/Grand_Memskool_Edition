import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Cookie, Download, Loader2, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/app/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { authErrorMessage } from "@/lib/errors/auth-errors";
import { openConsentSettings } from "@/lib/consent";
import {
  checkAccountDeletion,
  deleteAccount,
  downloadMyData,
} from "@/features/account/account.functions";

/** Settings → Privacy & data: download a copy, cookie choices, delete the account. */
export function PrivacyDataPanel({ email }: { email: string | null }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [downloading, setDownloading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [deleting, setDeleting] = useState(false);

  async function download() {
    setDownloading(true);
    try {
      const json = await downloadMyData();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `memskool-my-data-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("Your data file is downloading");
    } catch (error) {
      toast.error(authErrorMessage(error));
    } finally {
      setDownloading(false);
    }
  }

  async function startDelete() {
    setChecking(true);
    try {
      const result = (await checkAccountDeletion()) as { blocked: boolean; reason?: string };
      if (result.blocked) {
        toast.error(result.reason ?? "This account cannot be deleted yet.", { duration: 9000 });
        return;
      }
      setConfirm("");
      setOpen(true);
    } catch (error) {
      toast.error(authErrorMessage(error));
    } finally {
      setChecking(false);
    }
  }

  async function confirmDelete() {
    setDeleting(true);
    try {
      await deleteAccount({ data: { confirmEmail: confirm } });
      // The sign-in no longer exists; clear local state and leave.
      const { signOut } = await import("@/features/auth/services/auth.service");
      await signOut().catch(() => undefined);
      qc.clear();
      toast.success("Your account has been deleted");
      await navigate({ to: "/", replace: true });
    } catch (error) {
      toast.error(authErrorMessage(error));
      setDeleting(false);
    }
  }

  const matches = Boolean(email) && confirm.trim().toLowerCase() === email?.trim().toLowerCase();

  return (
    <Panel
      className="mt-6"
      title="Privacy & data"
      description="Your rights under our Privacy Policy and Uganda's Data Protection and Privacy Act"
    >
      <div className="divide-y divide-border">
        <Row
          icon={Download}
          title="Download my data"
          text="A file (JSON) with your profile and the records linked to your account."
          action={
            <Button
              size="sm"
              variant="outline"
              disabled={downloading}
              onClick={() => void download()}
            >
              {downloading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              Download
            </Button>
          }
        />
        <Row
          icon={Cookie}
          title="Cookie choices"
          text="Allow or stop Google Analytics on this device."
          action={
            <Button size="sm" variant="outline" onClick={() => openConsentSettings()}>
              Change
            </Button>
          }
        />
        <Row
          icon={ShieldCheck}
          title="Privacy Policy and Terms"
          text={
            <>
              Read how we handle data in the{" "}
              <a href="/privacy" target="_blank" className="font-medium text-foreground underline">
                Privacy Policy
              </a>{" "}
              and the{" "}
              <a href="/terms" target="_blank" className="font-medium text-foreground underline">
                Terms of Use
              </a>
              .
            </>
          }
        />
        <Row
          icon={Trash2}
          title="Delete my account"
          text="Permanently removes your sign-in, Locker files, AI chats, notifications and other personal data. Messages you sent stay in their conversations, school records stay with your school, and payment records are kept as tax law requires."
          danger
          action={
            <Button
              size="sm"
              variant="destructive"
              disabled={checking}
              onClick={() => void startDelete()}
            >
              {checking ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}
              Delete
            </Button>
          }
        />
      </div>

      <AlertDialog open={open} onOpenChange={(next) => !deleting && setOpen(next)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete your Memskool account?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 text-sm">
                <p>This cannot be undone. We will:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>remove your sign-in, so you can no longer log in;</li>
                  <li>
                    delete your Locker files, AI chats and notes, notifications and applications;
                  </li>
                  <li>take down any Home videos you made (including their YouTube copies);</li>
                  <li>remove your Gold tutor profile, if you have one.</li>
                </ul>
                <p>
                  Your school keeps its own records, such as marks and attendance. Download your
                  data first if you want a copy.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2">
            <Label htmlFor="delete-confirm">
              Type <span className="font-semibold">{email ?? "your email"}</span> to confirm
            </Label>
            <Input
              id="delete-confirm"
              type="email"
              autoComplete="off"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              disabled={deleting}
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Keep my account</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={!matches || deleting}
              onClick={() => void confirmDelete()}
            >
              {deleting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}
              Delete permanently
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Panel>
  );
}

function Row({
  icon: Icon,
  title,
  text,
  action,
  danger = false,
}: {
  icon: typeof Download;
  title: string;
  text: ReactNode;
  action?: ReactNode;
  danger?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${danger ? "bg-destructive/10 text-destructive" : "bg-secondary"}`}
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{text}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
