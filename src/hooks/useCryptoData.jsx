import { useState, useEffect } from "react";

export const useCryptoData = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true"
    )
      .then((res) => res.json())
      .then((data) => setCoins(data))
      .finally(() => setLoading(false));
  }, []);

  return { coins, loading };
};
