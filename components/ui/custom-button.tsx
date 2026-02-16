import { Button, ButtonProps } from "tamagui";

const CustomButton = ({ children, ...props }: ButtonProps) => {
  return (
    <Button {...props}>
      <Button.Text fontSize={14}>{children}</Button.Text>
    </Button>
  );
};

export default CustomButton;
