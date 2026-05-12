import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button, Stack, Typography } from "@mui/material";
import { exerciseOptions } from "../utils/fetchData";

function ExerciseCard({ exercise }) {
  const [imageUrl, setImageUrl] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  // Detect if card is visible on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          console.log(`${exercise.name} is now visible, fetching image...`);
          setIsVisible(true);
          observer.unobserve(entry.target); // Only observe once
        }
      },
      { rootMargin: "100px" }, // Start fetching 100px before card enters viewport
    );

    const currentRef = cardRef.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [exercise.name]);

  // Fetch image only when visible
  useEffect(() => {
    const fetchExerciseImage = async () => {
      if (!isVisible || imageUrl) return; // Already loaded or not visible yet

      try {
        setImageLoading(true);
        console.log(`Fetching image blob for ${exercise.name}`);
        const url = `https://exercisedb.p.rapidapi.com/image?exerciseId=${exercise.id}&resolution=180`;

        const response = await fetch(url, exerciseOptions);

        if (!response.ok) {
          throw new Error(`Image fetch failed: ${response.status}`);
        }

        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        setImageUrl(blobUrl);
        console.log(`Image loaded for ${exercise.name}`);
      } catch (error) {
        console.error(`Failed to fetch image for ${exercise.name}:`, error);
        setImageUrl(""); // Fallback: no image
      } finally {
        setImageLoading(false);
      }
    };

    if (exercise?.id) {
      fetchExerciseImage();
    }

    // Cleanup: revoke blob URL on unmount
    return () => {
      if (imageUrl && imageUrl.startsWith("blob:")) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [isVisible, exercise.id, exercise.name, imageUrl]);

  return (
    <div ref={cardRef}>
      <Link className="exercise-card" to={`/exercise/${exercise.id}`}>
        {imageLoading ? (
          <div
            style={{
              width: "100%",
              height: "300px",
              backgroundColor: "#f0f0f0",
            }}
          />
        ) : imageUrl ? (
          <img src={imageUrl} alt={exercise.name} loading="lazy" />
        ) : (
          <div
            style={{
              width: "100%",
              height: "300px",
              backgroundColor: "#e0e0e0",
            }}
          />
        )}
        <Stack direction="row">
          {exercise.bodyPart && (
            <Button
              sx={{
                ml: "21px",
                color: "#fff",
                background: "#fcc757",
                fontSize: "14px",
                borderRadius: "20px",
                textTransform: "capitalize",
              }}
            >
              {exercise.bodyPart}
            </Button>
          )}
        </Stack>
        <Typography
          ml="21px"
          color="#000"
          fontWeight="bold"
          mt="11px"
          pb="10px"
          textTransform="capitalize"
          fontSize="22px"
        >
          {exercise.name}
        </Typography>
      </Link>
    </div>
  );
}

export default ExerciseCard;
