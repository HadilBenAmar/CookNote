import { Input } from '@/components/atoms/Input';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export function SearchBar({ value, onChangeText }: Props) {
  return (
    <Input
      value={value}
      onChangeText={onChangeText}
      placeholder="Rechercher un titre ou un ingrédient"
      autoCorrect={false}
      returnKeyType="search"
      clearButtonMode="while-editing"
    />
  );
}
