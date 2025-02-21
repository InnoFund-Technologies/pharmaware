import MuiModal, {ModalProps} from "@mui/material/Modal";
import {useAppSelector} from "@lib/redux-hooks";
import {backdropClasses} from "@mui/material";

interface Props extends Omit<ModalProps, "open"> {
  open: string | null
}

export default function Modal({open, sx, children, ...props}: Props) {
  const {show} = useAppSelector((state) => state.modal);
  console.log(show)
  return (
    <MuiModal
      {...props}
      open={show === open}
      sx={{
        ...sx,
        top: 34,
        [`& .${backdropClasses.root}`]: {
          top: 34
        },
      }}
    >
      {children}
    </MuiModal>
  )
}