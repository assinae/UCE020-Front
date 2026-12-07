import { ConfirmModal } from '@/components/modals/confirm-modal';
import { getConfirmPresenceMessage } from '@/features/participants/presence/utils/presenceMessages';

interface ConfirmPresenceModalProps {
  open: boolean;
  participantName: string | null;
  activityTitle: string;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

/** Liberação manual da presença, feita pelo organizador sem passar pelo QR. */
export function ConfirmPresenceModal({
  open,
  participantName,
  activityTitle,
  onClose,
  onConfirm,
}: ConfirmPresenceModalProps) {
  if (!participantName) return null;

  const messages = getConfirmPresenceMessage(participantName, activityTitle);

  return (
    <ConfirmModal
      open={open}
      onClose={onClose}
      message={messages.message}
      emphasisEndText={messages.emphasisEndText}
      confirmText="Confirmar presença"
      cancelText="Cancelar"
      onConfirm={onConfirm}
      type="success"
    />
  );
}
