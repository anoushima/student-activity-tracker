// src/components/ActivityList.tsx

import React from "react";

function ActivityList({
  activities,
  deleteActivity,
}: any) {

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">

      <h2 className="text-2xl font-semibold mb-6 text-center">
        Activities
      </h2>

      <table className="mx-auto w-[90%] border-2 border-gray-400">

        <thead className="bg-gray-200">

          <tr>

            <th className="border border-gray-400 p-4">
              Name
            </th>

            <th className="border border-gray-400 p-4">
              Activity
            </th>

            <th className="border border-gray-400 p-4">
              Hours
            </th>

            <th className="border border-gray-400 p-4">
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {activities.length > 0 ? (

            activities.map((item: any) => (

              <tr
                key={item.id}
                className="text-center hover:bg-gray-100"
              >

                <td className="border border-gray-400 p-4">
                  {item.name}
                </td>

                <td className="border border-gray-400 p-4">
                  {item.activity}
                </td>

                <td className="border border-gray-400 p-4">
                  {item.hours}
                </td>

                <td className="border border-gray-400 p-4">

                  <button
                    onClick={() =>
                      deleteActivity(item.id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan={4}
                className="border border-gray-400 p-4 text-center"
              >
                No activities found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default ActivityList;