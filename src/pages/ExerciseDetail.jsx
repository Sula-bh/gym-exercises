import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box } from "@mui/material";

import { exerciseOptions, fetchData, youtubeOptions } from "../utils/fetchData";
import Detail from "../components/Detail";
import ExerciseVideos from "../components/ExerciseVideos";
import SimilarExercises from "../components/SimilarExercises";

function ExerciseDetail() {
  const [exerciseDetail, setExerciseDetail] = useState({});
  const [exerciseVideos, setExerciseVideos] = useState([]);
  const [targetMuscleExercises, setTargetMuscleExercises] = useState([]);
  const [equipmentExercises, setEquipmentExercises] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const fetchExercisesData = async () => {
      const exerciseDbUrl = "https://exercisedb.p.rapidapi.com/exercises";
      const youtubeSearchUrl =
        "https://youtube-search-and-download.p.rapidapi.com";

      const exerciseDetailData = await fetchData(
        `${exerciseDbUrl}/exercise/${id}`,
        exerciseOptions,
      );
      setExerciseDetail(exerciseDetailData);

      const exerciseVideosData = await fetchData(
        `${youtubeSearchUrl}/search?query=${exerciseDetailData.name}`,
        youtubeOptions,
      );
      setExerciseVideos(exerciseVideosData.contents);

      let targetMuscleExercisesData = [];
      const targetLimit = 10; // BASIC plan limit
      let targetOffset = 0;
      let targetHasMore = true;

      while (targetHasMore && targetMuscleExercisesData.length < 50) {
        // Safety limit
        const url = `${exerciseDbUrl}/target/${exerciseDetailData.target}?sortOrder=ascending&limit=${targetLimit}&offset=${targetOffset}&sortMethod=bodyPart`;
        console.log(`Fetching target muscle exercises, offset ${targetOffset}`);
        const exercisesData = await fetchData(url, exerciseOptions);

        if (!Array.isArray(exercisesData)) {
          console.error(
            "Unexpected target muscle exercises response:",
            exercisesData,
          );
          break;
        }

        if (exercisesData.length === 0) {
          console.log("No more target muscle exercises");
          targetHasMore = false;
          break;
        }

        targetMuscleExercisesData =
          targetMuscleExercisesData.concat(exercisesData);
        console.log(
          `Added ${exercisesData.length} target exercises, total: ${targetMuscleExercisesData.length}`,
        );

        if (exercisesData.length < targetLimit) {
          console.log("Reached end of target muscle exercises");
          targetHasMore = false;
        } else {
          targetOffset += targetLimit;
        }
      }
      setTargetMuscleExercises(targetMuscleExercisesData);

      let equipmentExercisesData = [];
      const equipmentLimit = 10; // BASIC plan limit
      let equipmentOffset = 0;
      let equipmentHasMore = true;

      while (equipmentHasMore && equipmentExercisesData.length < 50) {
        // Safety limit
        const url = `${exerciseDbUrl}/equipment/${exerciseDetailData.equipment}?sortOrder=ascending&limit=${targetLimit}&offset=${targetOffset}&sortMethod=bodyPart`;
        console.log(`Fetching equipment exercises, offset ${equipmentOffset}`);
        const exercisesData = await fetchData(url, exerciseOptions);

        if (!Array.isArray(exercisesData)) {
          console.error(
            "Unexpected equipment exercises response:",
            exercisesData,
          );
          break;
        }

        if (exercisesData.length === 0) {
          console.log("No more equipment exercises");
          equipmentHasMore = false;
          break;
        }

        equipmentExercisesData = equipmentExercisesData.concat(exercisesData);
        console.log(
          `Added ${exercisesData.length} equipment exercises, total: ${equipmentExercisesData.length}`,
        );

        if (exercisesData.length < equipmentLimit) {
          console.log("Reached end of equipment exercises");
          equipmentHasMore = false;
        } else {
          equipmentOffset += equipmentLimit;
        }
      }
      setEquipmentExercises(equipmentExercisesData);
    };
    fetchExercisesData();
  }, [id]);

  return (
    <Box>
      <Detail exerciseDetail={exerciseDetail} />
      <ExerciseVideos
        exerciseVideos={exerciseVideos}
        name={exerciseDetail.name}
      />
      <SimilarExercises
        targetMuscleExercises={targetMuscleExercises}
        equipmentExercises={equipmentExercises}
      />
    </Box>
  );
}

export default ExerciseDetail;
