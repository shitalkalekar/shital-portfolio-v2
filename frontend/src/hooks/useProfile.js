import { useEffect, useState } from "react";
import { getProfile } from "../services/profile.service.js";
import portfolioFallback from "../data/portfolioFallback.json";

const useProfile = () => {
  const [profile, setProfile] = useState(portfolioFallback.profile);

  useEffect(() => {
    let isMounted = true;

    const refreshProfile = async () => {
      try {
        const response = await getProfile();

        if (!isMounted) return;

        if (response.success && response.data) {
          setProfile(response.data);
        }
      } catch (err) {
        if (!isMounted) return;
        console.warn("Background profile refresh failed; using fallback data:", err.message);
      }
    };

    refreshProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    profile,
    loading: false,
    error: "",
  };
};

export default useProfile;

