// src/components/ActivityForm.tsx

import React, { useState } from "react";
import API from "../api";

interface Props {
  fetchActivities: () => void;
  fetchSummary: () => void;
}

function ActivityForm({
  fetchActivities,
  fetchSummary,
}: Props) {

  const [name, setName] =
    useState("");

  const [activity, setActivity] =
    useState("");

  const [hours, setHours] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!name || !activity || !hours) {

      setError("All fields are required");

      return;
    }

    try {

      await API.post("/activities", {
        name,
        activity,
        hours: Number(hours),
      });

      setName("");
      setActivity("");
      setHours("");

      setError("");

      fetchActivities();
      fetchSummary();

    } catch (error) {

      setError("Failed to add activity");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">

      <h2 className="text-2xl font-semibold mb-4">
        Add Activity
      </h2>

      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-4 gap-4"
      >

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="border p-3 rounded"
        />

        <input
          type="text"
          placeholder="Activity"
          value={activity}
          onChange={(e) =>
            setActivity(e.target.value)
          }
          className="border p-3 rounded"
        />

        <input
          type="number"
          placeholder="Hours"
          value={hours}
          onChange={(e) =>
            setHours(e.target.value)
          }
          className="border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded p-3 hover:bg-blue-700"
        >
          Add
        </button>

      </form>

    </div>
  );
}

export default ActivityForm;