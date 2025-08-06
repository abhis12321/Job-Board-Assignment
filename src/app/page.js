"use client";

import { useState, useMemo } from "react";
import { Search, MapPin, Building2, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { jobsAPI } from "@/api/jobs";
import LoadingPage from "@/components/ui/loading";
import ErrorPage from "@/components/ui/error";

export default function JobListings() {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: jobsData,
    isPending: JobsDataLoading,
    isError: JobsDataError,
  } = useQuery({
    queryKey: ["job-postings"],
    queryFn: jobsAPI.getAllJobs,
  });

  const filteredJobsData = useMemo(() => {
    let filtered = jobsData;
    if (searchTerm) {
      filtered = jobsData.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
          job.location.toLowerCase().includes(searchTerm.trim().toLowerCase())
      );
    }
    return filtered;
  }, [searchTerm, jobsData]);

  if (JobsDataLoading) {
    return <LoadingPage />;
  } else if (JobsDataError) {
    return <ErrorPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Job Board</h1>
            <nav className="flex space-x-4">
              <Link
                href="/"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Jobs
              </Link>
              <Link href="/admin" className="text-gray-600 hover:text-gray-800">
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search jobs by title, company, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredJobsData.length} job
            {filteredJobsData.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Job Listings */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobsData.map((job) => (
            <Card
              key={job._id}
              className="hover:shadow-lg transition-shadow duration-200"
            >
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">
                  {job.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 text-gray-600">
                  <Building2 className="h-4 w-4" />
                  {job.company}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                  <p className="text-gray-700 line-clamp-3">
                    {job.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Posted {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <Link href={`/apply/${job._id}`}>
                    <Button className="w-full mt-4">Apply Now</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobsData.length === 0 && !JobsDataLoading && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No jobs found
            </h3>
            <p className="text-gray-600">Try adjusting your search terms</p>
          </div>
        )}
      </main>
    </div>
  );
}
