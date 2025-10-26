import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Van {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  type: string;
}

interface VansResponse {
  vans: Van[];
}

export const Vans: React.FC = () => {
  const [vans, setVans] = useState<ReadonlyArray<Van>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVans = async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/vans");
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      const data: VansResponse = await response.json();
      
      setVans([...data.vans]); // new array for immutability
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchVans();
  }, []);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2 className="error-message">Error: {error}</h2>;
  }

  return (
    <div className="van-list-container">
      <h1>Explore our van options</h1>
      <div className="van-list">
        {vans.map((van) => (
          <Link to={`/vans/${van.id}`} key={van.id}>
            <div className="van-tile">
              <img src={van.imageUrl} alt={van.name} />
              <div className="van-info">
                <h3>{van.name}</h3>
                <p>
                  ${van.price}
                  <span>/day</span>
                </p>
              </div>
              <i className={`van-type ${van.type} selected`}>{van.type}</i>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
