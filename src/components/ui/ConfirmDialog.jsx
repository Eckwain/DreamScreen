import styled from 'styled-components';
import { Alert } from './Alert';
import { Button } from './Button';
import { Modal } from './Modal';

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  pendingLabel = 'Подождите…',
  isPending = false,
  error,
  onConfirm,
  onClose,
}) {
  return (
    <Modal onClose={onClose}>
      <Modal.Header title={title} />
      <Modal.Body>
        <Description>{description}</Description>
        {error && <Alert>{error}</Alert>}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="ghost" onClick={onClose} disabled={isPending}>
          Отмена
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isPending}>
          {isPending ? pendingLabel : confirmLabel}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

const Description = styled.p`
  font-size: 14px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
