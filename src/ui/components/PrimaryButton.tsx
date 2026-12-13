import { Button, type ButtonProps } from './Button';

export function PrimaryButton(props: ButtonProps) {
  return <Button {...props} variant="primary" />;
}
