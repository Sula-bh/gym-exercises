import { useEffect, useState } from "react";
import Pagination from "@mui/material/Pagination";
import { Box, Stack, Typography } from "@mui/material";

import { exerciseOptions, fetchData } from "../utils/fetchData";
import ExerciseCard from "./ExerciseCard";

function Exercises({ exercises, setExercises, bodyPart }) {
  const [currentPage, setCurrentPage] = useState(1);
  const exercisesPerPage = 9;

  const indexOfLastExercise = currentPage * exercisesPerPage;
  const indexOfFirstExercise = indexOfLastExercise - exercisesPerPage;
  const currentExercises = exercises.slice(
    indexOfFirstExercise,
    indexOfLastExercise,
  );

  const paginate = (e, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 1800, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchExercisesData = async () => {
      let matchedExercises = [];

      if (bodyPart === "all") {
        console.log(`Fetching all exercises with offset pagination`);
        const baseUrl =
          "https://exercisedb.p.rapidapi.com/exercises?sortMethod=bodyPart&sortOrder=ascending";
        const limit = 10;
        let offset = 0;
        let hasMore = true;

        while (hasMore) {
          const url = `${baseUrl}&offset=${offset}&limit=${limit}`;
          console.log(`Fetching exercises with offset ${offset}, URL: ${url}`);
          const exercisesData = await fetchData(url, exerciseOptions);
          console.log(`Offset ${offset} response:`, exercisesData);

          if (!Array.isArray(exercisesData)) {
            console.error(
              `Unexpected response type at offset ${offset}:`,
              exercisesData,
            );
            break;
          }

          if (exercisesData.length === 0) {
            console.log(
              `No more exercises at offset ${offset}, stopping pagination`,
            );
            hasMore = false;
            break;
          }

          matchedExercises = matchedExercises.concat(exercisesData);
          console.log(
            `Added ${exercisesData.length} exercises, total: ${matchedExercises.length}`,
          );

          // Safety limit: stop if we've fetched more than 100 exercises to preserve API quota
          if (matchedExercises.length > 100) {
            console.log(
              `Reached safety limit of 100+ exercises (${matchedExercises.length}), stopping to preserve API quota`,
            );
            hasMore = false;
            break;
          }

          // If we got fewer than the limit, we've reached the end
          if (exercisesData.length < limit) {
            console.log(
              `Received ${exercisesData.length} exercises (less than limit ${limit}), reached end`,
            );
            hasMore = false;
          } else {
            offset += limit; // Move to next page
          }
        }

        console.log(`All exercises fetched. Total: ${matchedExercises.length}`);
      } else {
        console.log(`Fetching ${bodyPart} exercises with offset pagination`);
        const baseUrl = `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${bodyPart}?sortMethod=bodyPart&sortOrder=ascending`;
        const limit = 10;
        let offset = 0;
        let hasMore = true;

        while (hasMore) {
          const url = `${baseUrl}&offset=${offset}&limit=${limit}`;
          console.log(
            `Fetching ${bodyPart} exercises with offset ${offset}, URL: ${url}`,
          );
          const exercisesData = await fetchData(url, exerciseOptions);
          console.log(`${bodyPart} offset ${offset} response:`, exercisesData);

          if (!Array.isArray(exercisesData)) {
            console.error(
              `Unexpected response type at offset ${offset}:`,
              exercisesData,
            );
            break;
          }

          if (exercisesData.length === 0) {
            console.log(
              `No more ${bodyPart} exercises at offset ${offset}, stopping pagination`,
            );
            hasMore = false;
            break;
          }

          matchedExercises = matchedExercises.concat(exercisesData);
          console.log(
            `Added ${exercisesData.length} ${bodyPart} exercises, total: ${matchedExercises.length}`,
          );

          // Safety limit: stop if we've fetched more than 100 exercises to preserve API quota
          if (matchedExercises.length > 100) {
            console.log(
              `Reached safety limit of 100+ exercises for ${bodyPart} (${matchedExercises.length}), stopping to preserve API quota`,
            );
            hasMore = false;
            break;
          }

          // If we got fewer than the limit, we've reached the end
          if (exercisesData.length < limit) {
            console.log(
              `Received ${exercisesData.length} exercises (less than limit ${limit}), reached end`,
            );
            hasMore = false;
          } else {
            offset += limit; // Move to next page
          }
        }

        console.log(
          `${bodyPart} exercises fetched. Total: ${matchedExercises.length}`,
        );
      }
      setExercises(matchedExercises);
    };
    fetchExercisesData();
  }, [bodyPart, setExercises]);

  return (
    <Box id="exercises" sx={{ mt: { lg: "110px" } }} mt="50px" p="20px">
      <Typography variant="h3" mb="46px">
        Showing Results
      </Typography>
      <Stack
        direction="row"
        sx={{ gap: { lg: "110px", xs: "50px" } }}
        flexWrap="wrap"
        justifyContent="center"
      >
        {currentExercises.map((exercise, index) => (
          <ExerciseCard key={index} exercise={exercise} />
        ))}
      </Stack>
      <Stack mt="100px" alignItems="center">
        {exercises.length > 9 && (
          <Pagination
            color="standard"
            shape="rounded"
            defaultPage={1}
            count={Math.ceil(exercises.length / exercisesPerPage)}
            page={currentPage}
            onChange={paginate}
          />
        )}
      </Stack>
    </Box>
  );
}

export default Exercises;
