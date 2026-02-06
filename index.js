// ======== HELPER FUNCTIONS ========

// Validate inputs
function validateInputs(course, assignmentGroup) {
  const errorMsg = "Invalid course or assignment group";

  if (typeof course.id !== "number" || typeof assignmentGroup.course_id !== "number") {
    throw new Error("IDs must be numbers");
  }

  if (course.id !== assignmentGroup.course_id) {
    throw new Error("Assignment group does not belong to this course");
  }
}

// Check if assignment is already due
function isAssignmentDue(assignment, now) {
  return new Date(assignment.due_at) <= now;
}

// Apply late penalty if needed
function applyLatePenalty(score, maxPoints, submittedAt, dueAt) {
  const latePenaltyRate = 0.1;
  const isLate = new Date(submittedAt) > new Date(dueAt);

  if (isLate) {
    return score - maxPoints * latePenaltyRate;
  } else {
    return score;
  }
}

// ======== MAIN FUNCTION (REQUIRED BY SBA 308) ========

function getLearnerData(course, assignmentGroup, learnerSubmissions) {
  try {
    // ---- VALIDATION (rubric requirement) ----
    validateInputs(course, assignmentGroup);

    const now = new Date();

    // ---- FILTER ASSIGNMENTS THAT ARE NOT YET DUE ----
    const dueAssignments = assignmentGroup.assignments.filter(a =>
      isAssignmentDue(a, now)
    );

    const learnerResults = {};

    // ---- LOOP #1 (for...of) ----
    for (let sub of learnerSubmissions) {
      const learnerId = sub.learner_id;

      if (!learnerResults[learnerId]) {
        learnerResults[learnerId] = {
          id: learnerId,
          totalEarned: 0,
          totalPossible: 0,
          scores: {}
        };
      }

      // Find matching assignment
      const assignment = dueAssignments.find(a => a.id === sub.assignment_id);

      if (!assignment) {
        continue; // SKIP not-yet-due assignments (rubric requirement)
      }

      const maxPoints = assignment.points_possible;

      if (maxPoints === 0) {
        continue; // avoid divide by zero
      }

      let score = sub.submission.score;

      // Apply late penalty
      score = applyLatePenalty(
        score,
        maxPoints,
        sub.submission.submitted_at,
        assignment.due_at
      );

      const percentage = score / maxPoints;

      learnerResults[learnerId].scores[assignment.id] = percentage;
      learnerResults[learnerId].totalEarned += score;
      learnerResults[learnerId].totalPossible += maxPoints;
    }

    // ---- LOOP #2 (for...in) ----
    const output = [];

    for (let id in learnerResults) {
      const learner = learnerResults[id];

      let avg = 0;
      if (learner.totalPossible > 0) {
        avg = learner.totalEarned / learner.totalPossible;
      }

      const result = {
        id: learner.id,
        avg: avg,
        ...learner.scores
      };

      output.push(result);
    }

    return output;
  } catch (err) {
    console.error("Error:", err.message);
    return [];
  }
}

// ======== SAMPLE DATA (USE FOR TESTING) ========

const course = {
  id: 1,
  name: "JavaScript Fundamentals"
};

const assignmentGroup = {
  id: 10,
  name: "Projects",
  course_id: 1,
  group_weight: 0.5,
  assignments: [
    {
      id: 101,
      name: "Project 1",
      due_at: "2024-01-01",
      points_possible: 100
    },
    {
      id: 102,
      name: "Project 2",
      due_at: "2099-01-01", // NOT YET DUE
      points_possible: 200
    }
  ]
};

const learnerSubmissions = [
  {
    learner_id: 1,
    assignment_id: 101,
    submission: {
      submitted_at: "2024-01-02", // late
      score: 90
    }
  },
  {
    learner_id: 2,
    assignment_id: 101,
    submission: {
      submitted_at: "2023-12-31", // on time
      score: 70
    }
  }
];

// ======== RUN PROGRAM ========
console.log(getLearnerData(course, assignmentGroup, learnerSubmissions));
