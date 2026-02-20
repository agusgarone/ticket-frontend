import { Button, ButtonProps } from "tamagui";

const CustomButton = ({ children, ...props }: ButtonProps) => {
  return (
    <Button {...props} style={{ backgroundColor: "#d9d9d9" }}>
      <Button.Text fontSize={14} color="white">
        {children}
      </Button.Text>
    </Button>
  );
};

export default CustomButton;
