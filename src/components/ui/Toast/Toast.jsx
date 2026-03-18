import { Toaster } from 'react-hot-toast';

const Toast = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        duration: 4000,
        style: {
          background: '#0E0E0E',
          color: '#fff',
          padding: '16px 20px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          fontWeight: '500',
          border: '1px solid rgba(214, 40, 40, 0.2)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
        },
        success: {
          duration: 4000,
          iconTheme: {
            primary: '#D62828',
            secondary: '#fff',
          },
          style: {
            borderLeft: '4px solid #D62828',
          },
        },
        error: {
          duration: 5000,
          iconTheme: {
            primary: '#D62828',
            secondary: '#fff',
          },
          style: {
            borderLeft: '4px solid #D62828',
          },
        },
        loading: {
          iconTheme: {
            primary: '#D62828',
            secondary: '#fff',
          },
        },
      }}
    />
  );
};

export default Toast;
