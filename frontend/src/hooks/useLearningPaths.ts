import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { doc, setDoc, collection, onSnapshot, deleteDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import toast from "react-hot-toast";
import { Roadmap } from "../types";

export function useLearningPaths() {
  const [user, setUser] = useState<any>(null);
  const [learningPaths, setLearningPaths] = useState<any[]>([]);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) subscribeToLearningPaths(currentUser.uid);
      else setLearningPaths([]); // clear on logout
    });

    let unsubFirestore: any;

    const subscribeToLearningPaths = (uid: string) => {
      const colRef = collection(db, "users", uid, "learningPaths");
      unsubFirestore = onSnapshot(colRef, (snapshot) => {
        const paths = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setLearningPaths(paths);
      });
    };

    return () => {
      unsubAuth();
      if (unsubFirestore) unsubFirestore();
    };
  }, []);

  const addLearningPath = async (roadmap: Roadmap) => {
    if (!user) {
      toast.error("Please log in to start learning!");
      return;
    }

    const docRef = doc(collection(db, "users", user.uid, "learningPaths"));
    await setDoc(docRef, {
      roadmapId: roadmap.id,
      roadmap,
      startedAt: new Date().toISOString(),
      completedSteps: [],
      progress: 0,
    });

    toast.success("✅ Added to your current learnings!");
  };

  const removeLearningPath = async (docId: string) => {
    if (!user) return;

    const docRef = doc(db, "users", user.uid, "learningPaths", docId);
    await deleteDoc(docRef);
    toast.success("❌ Removed from your current learnings");
  };

  const toggleStepCompletion = async (roadmapId: string, stepId: string) => {
    if (!user) return;

    // Find the learning path doc for this roadmap
    const path = learningPaths.find((p) => p.roadmapId === roadmapId);
    if (!path) return;

    const completedSteps = path.completedSteps ?? [];
    const updatedSteps = completedSteps.includes(stepId)
    ? completedSteps.filter((id: string) => id !== stepId)
    : [...completedSteps, stepId];

    // Calculate new progress
    const totalSteps =
    path.roadmap.milestones?.reduce((sum: any, m: { steps: string | any[]; }) => sum + m.steps.length, 0) ??
    path.roadmap.steps.length;

    const progress = (updatedSteps.length / totalSteps) * 100;
    setLearningPaths((prev) =>
    prev.map((p) =>
      p.roadmapId === roadmapId ? { ...p, completedSteps: updatedSteps, progress } : p
    )
  );
    // Update Firestore
    const docRef = doc(db, "users", user.uid, "learningPaths", path.id);
    await setDoc(
      docRef,
      { completedSteps: updatedSteps, progress },
      { merge: true } // merge so other fields are preserved
    );
  };

  return {
    user,
    learningPaths,
    addLearningPath,
    removeLearningPath,
    toggleStepCompletion,
  };
}
