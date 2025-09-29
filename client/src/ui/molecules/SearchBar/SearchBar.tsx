// src/ui/molecules/SearchBar/SearchBar.tsx
import { InputGroup, Form } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ 
  value, 
  onChange, 
  placeholder = "Search across all fields..." 
}: SearchBarProps) => (
  <InputGroup>
    <InputGroup.Text className="bg-white border-end-0">
      <FaSearch className="text-muted" />
    </InputGroup.Text>
    <Form.Control
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border-start-0 ps-0"
      style={{ borderRadius: '0 6px 6px 0' }}
    />
  </InputGroup>
);