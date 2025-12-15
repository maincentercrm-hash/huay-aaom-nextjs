import React, { useState, useRef, useEffect } from 'react';

import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

import LogoSite from '../global/logoSite';
import { useConfig } from "../context/configContext";

interface PhoneNumberFormProps {
  onSubmit: (phoneNumber: string) => Promise<{
    success: boolean;
    line_sync_url?: string;
    error?: string;
    expected_number?: string;
    received_number?: string;
  }>;
}


const StyledTextField = styled(TextField)({
  '& .MuiInputBase-input': {
    textAlign: 'center',
    padding: '10px 0',
  },
  '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
    WebkitAppearance: 'none',
    margin: 0,
  },
  '& input[type=number]': {
    MozAppearance: 'textfield',
    background: 'white',
    borderRadius: '5px',
    borderColor: '#f3f4f6',
  },
});

const PhoneNumberForm: React.FC<PhoneNumberFormProps> = ({ onSubmit }) => {
  const { config } = useConfig();
  const [phoneNumber, setPhoneNumber] = useState(Array(10).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [lineSyncUrl, setLineSyncUrl] = useState<string | null>(null);

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 10);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]$/.test(value) && value !== '') return;
    const newPhoneNumber = [...phoneNumber];

    newPhoneNumber[index] = value;
    setPhoneNumber(newPhoneNumber);

    if (value !== '' && index < 9) {
      inputRefs.current[index + 1]?.focus();
    }
  };



  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && phoneNumber[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleFocus = (index: number) => {
    if (phoneNumber[index] !== '') {
      setPhoneNumber(prev => {
        const newPhoneNumber = [...prev];

        newPhoneNumber[index] = '';

        return newPhoneNumber;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    const fullPhoneNumber = phoneNumber.join('');

    if (fullPhoneNumber.length === 10) {
      try {
        const result = await onSubmit(fullPhoneNumber);

        console.log("Submit result:", result);

        if (result.success) {
          setSuccessMessage("Phone number updated successfully");
          setLineSyncUrl(null);
        } else if (result.line_sync_url) {
          setLineSyncUrl(result.line_sync_url);
          setError("กรุณาเชื่อมต่อบัญชีของคุณกับ LINE ก่อน !!!");
        } else if (result.error === "Phone number does not match the data in the system") {
          setError(`เบอร์โทรศัพท์ไม่ตรงกับข้อมูลในระบบ`);
          setLineSyncUrl(null);
        } else {
          setError("Failed to update phone number");
          setLineSyncUrl(null);
        }
      } catch (error) {
        // console.error("Error submitting phone number:", error);
        setError("An unexpected error occurred");
        setLineSyncUrl(null);
      }
    }
  };

  const handleLineSyncClick = () => {
    if (lineSyncUrl) {
      window.open(lineSyncUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const backgroundImageUrl = config?.siteTemplate?.phoneNumberConfirm.background;

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center p-4"
      style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
    >
      <form onSubmit={handleSubmit} className='m-auto w-full'>
        <div className='text-center my-2 mx-auto max-w-[150px]'>
          <LogoSite />
        </div>
        <div className="flex justify-between mb-4">
          {phoneNumber.map((digit, index) => (
            <StyledTextField
              key={index}
              type="number"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e as React.KeyboardEvent<HTMLInputElement>)}
              onFocus={() => handleFocus(index)}
              inputRef={(el) => {
                inputRefs.current[index] = el;
              }}
              inputProps={{
                min: 0,
                max: 9,
                style: {
                  width: '2rem',
                }
              }}
              variant="outlined"
              size="small"
            />
          ))}
        </div>

        <h2 className="text-xl font-bold mb-4 text-center">กรุณากรอกเบอร์โทรศัพท์</h2>

        {error && (
          <div className="text-red-500 text-center mt-2 mb-4">{error}</div>
        )}

        {successMessage && (
          <div className="text-green-500 text-center mt-2 mb-4">{successMessage}</div>
        )}

        {lineSyncUrl && (
          <Button
            onClick={handleLineSyncClick}
            fullWidth
            variant='contained'
            color="success"
            className="mb-4"
          >
            เชื่อมต่อบัญชี LINE
          </Button>
        )}

        <Button
          type="submit"
          fullWidth
          variant='contained'
          disabled={phoneNumber.join('').length !== 10}
        >
          ยืนยัน
        </Button>
      </form>
    </div>
  );
};

export default PhoneNumberForm;
