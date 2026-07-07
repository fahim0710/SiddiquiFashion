import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { machines } from "@/lib/data";
import machinePhoto from "../../Photo for siddiqui/machine.png";

export default function Machinery() {
  const totalMachines = machines.reduce((acc, curr) => acc + curr.qty, 0);

  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />

      <main className="flex-1 bg-white">
        <div className="bg-gray-50 border-b border-gray-100 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-foreground">
              Machinery & Capacity
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Our factory operates {totalMachines}+ units of specialized
              equipment over a 16-hour daily operation window, ensuring rapid
              turnaround for high-volume orders.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Equipment Roster</h2>
              <div className="border border-gray-200 rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="py-4 px-6 font-semibold text-sm uppercase tracking-wider text-gray-600">
                        Machine Name
                      </th>
                      <th className="py-4 px-6 font-semibold text-sm uppercase tracking-wider text-gray-600 w-32 text-right">
                        Qty
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {machines.map((m, i) => (
                      <tr
                        key={i}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-6 text-gray-800 font-medium">
                          {m.name}
                        </td>
                        <td className="py-4 px-6 font-mono text-right text-gray-900 font-bold">
                          {m.qty}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 border-t-2 border-gray-200">
                      <td className="py-4 px-6 font-bold text-gray-800">
                        Total Units
                      </td>
                      <td className="py-4 px-6 font-mono text-right text-gray-900 font-bold text-lg">
                        {totalMachines}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="sticky top-24 space-y-8">
                <img
                  src={machinePhoto}
                  alt="Printing Machinery"
                  className="w-full h-auto rounded-sm border border-gray-200 shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
