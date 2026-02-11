import { useEffect, useState } from "react";

const useToken = (email) => {
  const [token, setToken] = useState("");

  useEffect(() => {
    if (email) {
      fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/jwt?email=${email}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.accessToken) {
            localStorage.setItem("accessToken", data.accessToken);
            setToken(data.accessToken);
          }
        })
        .catch((error) => {
          console.error("Error fetching the token:", error);
        });
    }
  }, [email]);

  return [token];
};

export default useToken;
