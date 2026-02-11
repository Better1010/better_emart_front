"use client";
import { useEffect } from 'react';

export default function ToastifyLoader() {
  useEffect(() => {
    // Dynamically import Toastify CSS only when component mounts
    // This defers loading until after initial render
    import('react-toastify/dist/ReactToastify.css');
  }, []);

  return null;
}

