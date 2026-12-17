import { createContext, useContext, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { IconButton } from './IconButton';
import { XIcon } from './icons';

const ModalContext = createContext(null);

// Составной компонент: Modal, Modal.Header, Modal.Body, Modal.Footer
export function Modal({ children, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    const firstField = dialog.querySelector('input, textarea, select');
    if (firstField) {
      firstField.focus();
    } else {
      dialog.focus();
    }
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <ModalContext.Provider value={{ onClose }}>
      <Backdrop onMouseDown={handleBackdropClick}>
        <Dialog
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          tabIndex={-1}
        >
          {children}
        </Dialog>
      </Backdrop>
    </ModalContext.Provider>
  );
}

function ModalHeader({ title, subtitle }) {
  const { onClose } = useContext(ModalContext);

  return (
    <HeaderRoot>
      <div>
        <Title id="modal-title">{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </div>
      <IconButton aria-label="Закрыть окно" onClick={onClose}>
        <XIcon />
      </IconButton>
    </HeaderRoot>
  );
}

function ModalBody({ children }) {
  return <BodyRoot>{children}</BodyRoot>;
}

function ModalFooter({ children }) {
  return <FooterRoot>{children}</FooterRoot>;
}

Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.backdrop};
  animation: ${fadeIn} ${({ theme }) => theme.motion.medium};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    backdrop-filter: blur(4px);
  }
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 460px;
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.modal};
  animation: ${slideUp} ${({ theme }) => theme.motion.medium};

  &:focus {
    outline: none;
  }
`;

const HeaderRoot = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 24px 24px 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 20px 16px 0;
  }
`;

const Title = styled.h2`
  font-size: 18px;
  font-weight: 500;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.text};
`;

const Subtitle = styled.p`
  margin-top: 4px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const BodyRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 20px 16px;
  }
`;

const FooterRoot = styled.footer`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 24px 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 0 16px 20px;
  }
`;
