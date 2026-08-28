import { Link2 } from "lucide-react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

export default function InvitePartnerModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Invite a partner">
      <div className="text-center py-2">
        <div className="w-14 h-14 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center mx-auto mb-4">
          <Link2 size={22} />
        </div>
        <p className="text-sm text-ink-soft leading-relaxed max-w-xs mx-auto">
          Invitations aren't connected yet — this is a preview of shared finances. Once the backend is
          in place, this will send a real invite so a partner can join and contribute.
        </p>
      </div>
      <Button className="w-full mt-6" size="lg" onClick={onClose}>
        Got it
      </Button>
    </Modal>
  );
}
