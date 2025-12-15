import React from 'react';

import { TextField, Box } from '@mui/material';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ color, onChange, label }) => {
  return (
    <Box display="flex" alignItems="center">
      <TextField
        label={label}
        value={color}
        onChange={(e) => onChange(e.target.value)}
        style={{ marginRight: '10px' }}
        size='small'
      />
      <input
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '50px', height: '50px' }}
      />
    </Box>
  );
};

export default ColorPicker;
