import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function NDAMockTestPage() {

  const navigate = useNavigate();

  return (

    <Layout>

      <div className="min-h-screen bg-gray-100 py-20 px-6">

        <h1 className="text-4xl font-bold text-center mb-14">
          NDA Mock Tests
        </h1>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">

          {/* MATHEMATICS */}
          <div
            onClick={() => navigate("/mocktest/nda/maths")}
            className="bg-white p-10 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition"
          >

            <h2 className="text-2xl font-bold text-center mb-4">
              Mathematics Mock Test
            </h2>

            <p className="text-gray-600 text-center">
              NDA Mathematics full length test
            </p>

          </div>


          {/* GAT */}
          <div
            onClick={() => navigate("/mocktest/nda/gat")}
            className="bg-white p-10 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition"
          >

            <h2 className="text-2xl font-bold text-center mb-4">
              General Ability Test
            </h2>

            <p className="text-gray-600 text-center">
              English • Physics • Chemistry • GK
            </p>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default NDAMockTestPage;