import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
}

export const PrimaryButton = ({ title, ...props }: ButtonProps) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.8}
      className="bg-coffee-primary h-16 rounded-2xl items-center justify-center w-full"
      {...props}
    >
      <Text className="text-white text-lg font-bold">
        {title}
      </Text>
    </TouchableOpacity>
  );
};