import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto py-8 px-4 md:px-8 lg:px-10 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent mb-1">
            Aditya Hans
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Building modern financial solutions with passion.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="mailto:adityahans.17@gmail.com"
            className="flex items-center gap-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors group"
            title="Email"
          >
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 transition-colors">
              <Mail size={18} />
            </div>
            <span className="text-sm font-medium hidden sm:inline">adityahans.17@gmail.com</span>
          </a>

          <a
            href="https://linkedin.com/in/adityahans17"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-500 hover:text-[#0077b5] dark:text-slate-400 dark:hover:text-[#0077b5] transition-colors group"
            title="LinkedIn"
          >
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:bg-[#0077b5]/10 dark:group-hover:bg-[#0077b5]/20 transition-colors">
              <Linkedin size={18} />
            </div>
            <span className="text-sm font-medium hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href="https://github.com/AddyTheDeveloper"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
            title="GitHub"
          >
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
              <Github size={18} />
            </div>
            <span className="text-sm font-medium hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/50 text-center">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} Expense Tracker Dashboard. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
