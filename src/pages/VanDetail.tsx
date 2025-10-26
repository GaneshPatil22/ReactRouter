import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export interface Van {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  type: string;
}

export interface VansResponse {
  vans: Van;
}

export const VanDetail = () => {
  const params = useParams();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [van, setVan] = useState<Van | null>(null);

  const fetchVanDetails = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/vans/${params.id}`);
      const data: VansResponse = await res.json();
      setVan(data.vans);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchVanDetails();
  }, [fetchVanDetails]);

  if (isLoading) {
    return <h2>Loading123...</h2>;
  }

  if (error) {
    return <h2 className="error-message">Error: {error}</h2>;
  }
  console.log("Here i'm with data");
  console.log(van);
  console.log(isLoading);
  console.log(error);
  return (
    <div className="van-detail-container">
      {van && (
        <div className="van-detail">
          <img src={van.imageUrl} />
          <i className={`van-type ${van.type} selected`}>{van.type}</i>
          <h2>{van.name}</h2>
          <p className="van-price">
            <span>${van.price}</span>/day
          </p>
          <p>{van.description}</p>
          <button className="link-button">Rent this van</button>
        </div>
      )}
    </div>
  );
};
