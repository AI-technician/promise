/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PledgesViewer } from "./components/PledgesViewer";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans selection:bg-blue-200 dark:selection:bg-blue-900 transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <PledgesViewer />
      </main>
      <Footer />
    </div>
  );
}
