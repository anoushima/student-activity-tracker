import React from "react";

function Summary({ summary }: any) {

  return (
    <div className="grid md:grid-cols-3 gap-4 mb-6">

      <div className="bg-white p-6 rounded-lg shadow">

        <h3 className="text-lg font-semibold mb-2">
          Total Entries
        </h3>

        <p className="text-3xl font-bold">
          {summary.total_entries}
        </p>

      </div>

      <div className="bg-white p-6 rounded-lg shadow">

        <h3 className="text-lg font-semibold mb-2">
          Total Hours
        </h3>

        <p className="text-3xl font-bold">
          {summary.total_hours}
        </p>

      </div>

      <div className="bg-white p-6 rounded-lg shadow">

        <h3 className="text-lg font-semibold mb-2">
          Most Active User
        </h3>

        <p className="text-3xl font-bold">
          {summary.most_active_user || "N/A"}
        </p>

      </div>

    </div>
  );
}

export default Summary;