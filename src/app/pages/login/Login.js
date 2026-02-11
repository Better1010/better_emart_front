import React, { useState, useEffect } from 'react';
import { FaGoogle, FaTimes } from 'react-icons/fa';
import { signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, db } from './firebase/firebase'; // Ensure to import your Firebase auth and Firestore instances
import { setDoc, doc } from 'firebase/firestore';
import { saveCart } from '../Shared/Cart/cartService'; // Import your saveCart function
import { getErrorMessage } from './errorMessages'; // Import your error message handler
import loginSideImage from '../../../images/betteremart.png'; 
import logo from  '../../../images/betteremart.png'
import Image from 'next/image';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    // Example: Perform any necessary operations with cartItems from localStorage
  }, []);

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      handleLoginSuccess(result.user);
    } catch (err) {
      setError(getErrorMessage(err.code));
    }
  };

  const handleEmailLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // Example: Console log the logged in user's information


      // Fetch current user details after login
      const currentUser = auth.currentUser;
      if (currentUser) {
        const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        //window.location.href = '/pages/completion';
        await saveCart(currentUser.uid, cartItems);
    
        setToastMessage("Login successful!");
      
        setShowToast(true);
        setShowModal(false);
        setTimeout(() => {
          setShowToast(false);
        }, 1000);
      }
    } catch (err) {
      setError(getErrorMessage(err.code));
    }
  };

  const handleSignUp = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (user) {
        await updateProfile(user, {
          displayName: name,
          phoneNumber: phone
        });

        const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        await saveCart(user.uid, cartItems);

        // Save user info to Firestore
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          name,
          email,
          phone
        });

        // Upload user data to MongoDB through your server
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/addusers`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            uid: user.uid,
            name,
            email,
            phone
          }),
        });

        const data = await response.json();

        if (response.ok) {
          setToastMessage("Sign up successful!");
          setShowToast(true);
          setShowModal(false);
          setTimeout(() => {
            setShowToast(false);
          }, 1000);
        } else {
          throw new Error(data.message);
        }
      }
    } catch (err) {
      setError(getErrorMessage(err.code || err.message));
    }
  };


  const handleLoginSuccess = async (user) => {
    setToastMessage("Login successful!");
    setShowModal(false);
    setShowToast(true);

    // Retrieve cart items from localStorage (Example: Already shown in handleEmailLogin)

    // Save cart items to Firestore if needed (Example: Already shown in handleEmailLogin)

    setTimeout(() => {
      setShowToast(false);
    }, 1000);
  };

  return (
    <>
    {showModal && (
      <dialog id="login_modal" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box relative p-6 max-w-md mx-auto bg-white rounded-lg shadow-lg">
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            onClick={() => {
              setShowModal(false); 
              setTimeout(() => setShowModal(true), 500); 
            }}
          >
            <FaTimes />
          </button>
  
       <div className="text-center mb-6 p-4 ">
  <Image src={logo} alt="Logo" width={100} height={100} className="mx-auto mb-4 border-2 rounded-full border-primary" />
  <h3 className="font-bold text-xl">{isSignUp ? 'Sign Up' : 'Login'}</h3>
</div>

          <div className="py-4">
            <button
              className="w-full py-3 mb-4 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition duration-200"
              onClick={handleGoogleLogin}
            >
              <FaGoogle className="mr-2" /> {isSignUp ? 'Sign Up' : 'Login'} with Google
            </button>
  
            {isSignUp && (
              <>
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </>
            )}
  
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
  
            {isSignUp ? (
              <button
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                onClick={handleSignUp}
              >
                Sign Up
              </button>
            ) : (
              <button
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                onClick={handleEmailLogin}
              >
                Login
              </button>
            )}
  
            <div className="mt-6 text-center">
              {isSignUp ? (
                <p>
                  Already have an account?{' '}
                  <span
                    className="text-blue-500 cursor-pointer"
                    onClick={() => setIsSignUp(false)}
                  >
                    Login here
                  </span>
                </p>
              ) : (
                <p>
                  Don't have an account?{' '}
                  <span
                    className="text-blue-500 cursor-pointer"
                    onClick={() => setIsSignUp(true)}
                  >
                    Sign Up here
                  </span>
                </p>
              )}
            </div>
  
            {error && <div className="mt-4 text-red-500 text-center">{error}</div>}
          </div>
        </div>
      </dialog>
    )}
  
    {showToast && (
      <div className="toast toast-center toast-middle">
        <div className="alert alert-success">
          <span>{toastMessage}</span>
        </div>
      </div>
    )}
  </>
  
  );
};

export default Login;
