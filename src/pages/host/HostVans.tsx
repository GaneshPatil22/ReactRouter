import { useEffect, useState } from "react";

export const HostVans = () => {
  const [isLoading, setIsLoading] = useState(false);

  const getHostVans = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/host/vans");
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      const data1 = await response.json();
      console.log(data1);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.log(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getHostVans();
  }, []);

  return <>{isLoading ? <h1>Loaddingggg</h1> : <h1>Hostvans</h1>}</>;
};
