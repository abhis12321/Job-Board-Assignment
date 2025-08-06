"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Building2, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/toast/toastProvider";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { jobsAPI } from "@/api/jobs";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import LoadingPage from "@/components/ui/loading";
import ErrorPage from "@/components/ui/error";

const initial_form_state = {
  name: "",
  email: "",
  resumeUrl: "",
  coverLetter: "",
};
export default function ApplyPage() {
  const params = useParams();
  const { toast } = useToast();
  const jobId = params.jobId;
  const [formData, setFormData] = useState(initial_form_state);

  const {
    data: jobData,
    isPending: isJobDataLoading,
    isError: jobDataError,
  } = useQuery({
    queryKey: ["job-info"],
    queryFn: () => jobsAPI.getJobById(jobId),
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const { mutate: mutateJobApplication, isPending: submitting } =
    useMutationHandler(jobsAPI.applyToJob, {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Your application has been received successfully!",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Your application has been failed for Job opening",
          variant: "destructive",
        });
      },
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.resumeUrl) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    mutateJobApplication({ ...formData, jobId: jobData._id });
  };

  if (isJobDataLoading) {
    return <LoadingPage />;
  } else if (jobDataError || !jobData) {
    return <ErrorPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Jobs
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">
              Apply for Position
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Job Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">
                {jobData.title}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 text-lg">
                <Building2 className="h-5 w-5" />
                {jobData.company}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{jobData.location}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Job Description
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {jobData.description}
                  </p>
                </div>
                <div className="text-sm text-gray-500">
                  Posted on {new Date(jobData.createdAt).toLocaleDateString()}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Application Form */}
          <Card>
            <CardHeader>
              <CardTitle>Submit Your Application</CardTitle>
              <CardDescription>
                Fill out the form below to apply for this position
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="resumeUrl">Resume URL *</Label>
                  <Input
                    id="resumeUrl"
                    name="resumeUrl"
                    type="url"
                    value={formData.resumeUrl}
                    onChange={handleInputChange}
                    placeholder="https://example.com/your-resume.pdf"
                    required
                  />
                  <p className="text-sm text-gray-500">
                    Please provide a link to your resume (Google Drive, Dropbox,
                    etc.)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                  <Textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    placeholder="Tell us why you're interested in this position..."
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Application
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
