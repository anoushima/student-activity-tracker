// src/App.tsx

import React, {
  useEffect,
  useState,
} from "react";

import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import Summary from "./components/Summary";

import API from "./api";

function App() {

  const [activities, setActivities] =
    useState([]);

  const [summary, setSummary] =
    useState({
      total_entries: 0,
      total_hours: 0,
      most_active_user: "",
    });

  const [loading, setLoading] =
    useState(false);

  // Fetch activities
  const fetchActivities = async () => {

    setLoading(true);

    try {

      const response =
        await API.get("/activities");

      setActivities(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  // Fetch summary
  const fetchSummary = async () => {

    try {

      const response =
        await API.get("/summary");

      setSummary(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  // Delete activity
  const deleteActivity = async (
    id: number
  ) => {

    try {

      await API.delete(
        `/activities/${id}`
      );

      fetchActivities();
      fetchSummary();

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchActivities();
    fetchSummary();

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-screen-xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8">
          Student Activity Tracker
        </h1>

        <ActivityForm
          fetchActivities={fetchActivities}
          fetchSummary={fetchSummary}
        />

        {loading ? (

          <div className="flex justify-center mt-10">

            <p className="text-xl font-semibold">
              Loading...
            </p>

          </div>

        ) : (

          <ActivityList
            activities={activities}
            deleteActivity={deleteActivity}
          />

        )}

        <Summary summary={summary} />

      </div>

    </div>
  );
}

export default App;