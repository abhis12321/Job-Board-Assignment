"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Eye, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { jobsAPI } from "@/api/jobs";
import { useToast } from "@/components/toast/toastProvider";
import SignOut from "./SignOut";
import LoadingPage from "../ui/loading";
import ErrorPage from "../ui/error";

const initial_form_state = {
  title: "",
  company: "",
  location: "",
  description: "",
};

export default function AdminDashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState(initial_form_state);

  const {
    data: JobsData = [],
    isPending: isJobLoading,
    isError: isJobError,
  } = useQuery({
    queryKey: ["all-jobs"],
    queryFn: jobsAPI.getAllJobs,
  });

  const { mutate: addNewJob, isPending: NewJobAdding } = useMutationHandler(
    jobsAPI.addNewJob,
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "New Job opening added successfully!",
        });
        queryClient.invalidateQueries(["all-jobs"]);
        setIsDialogOpen(false);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to add New Job opening",
          variant: "destructive",
        });
      },
    }
  );

  const { mutate: updateJob, isPending: JobUpdating } = useMutationHandler(
    jobsAPI.updateJob,
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Job opening info modified successfully!",
        });
        queryClient.invalidateQueries(["all-jobs"]);
        setIsDialogOpen(false);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to modify Job opening info",
          variant: "destructive",
        });
      },
    }
  );

  const { mutate: deleteAJob, isPending: JobDeleting } = useMutationHandler(
    jobsAPI.deleteJob,
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "A Job opening info deleted successfully!",
        });
        queryClient.invalidateQueries(["all-jobs"]);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to delete the JOb opening info Try again",
          variant: "destructive",
        });
      },
    }
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(initial_form_state);
    setEditingJob(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.company ||
      !formData.location ||
      !formData.description
    ) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    return editingJob ? updateJob(formData) : addNewJob(formData);
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      id: job._id,
      title: job.title,
      company: job.company,
      location: job.location,
      description: job.description,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (jobId) => {
    if (!confirm("Are you sure you want to delete this job?")) {
      return;
    }
    deleteAJob(jobId);
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  if (isJobLoading) {
    return <LoadingPage />;
  } else if (isJobError) {
    return <ErrorPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <nav className="flex space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-800">
                Jobs
              </Link>
              <Link
                href="/admin"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{JobsData.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Listings
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{JobsData.length}</div>
            </CardContent>
          </Card>
        </div>

        <SignOut />

        {/* Actions */}
        <ActionButtonAndForm
          isDialogOpen={isDialogOpen}
          setIsDialogOpen={setIsDialogOpen}
          openCreateDialog={openCreateDialog}
          editingJob={editingJob}
          handleSubmit={handleSubmit}
          formData={formData}
          handleInputChange={handleInputChange}
        />

        <JobListingTable
          JobsData={JobsData}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </main>
    </div>
  );
}

const ActionButtonAndForm = ({
  isDialogOpen,
  setIsDialogOpen,
  openCreateDialog,
  editingJob,
  handleSubmit,
  formData,
  handleInputChange,
}) => (
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-xl font-semibold text-gray-900">Manage Jobs</h2>
    <Dialog
      open={isDialogOpen}
      onOpenChange={setIsDialogOpen}
      className="z-[90] bg-white"
    >
      <DialogTrigger asChild>
        <Button onClick={openCreateDialog}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Job
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {editingJob ? "Edit Job" : "Create New Job"}
          </DialogTitle>
          <DialogDescription>
            {editingJob
              ? "Update the job details below."
              : "Fill in the details to create a new job listing."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g. Frontend Developer"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="e.g. Tech Corp"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="e.g. San Francisco, CA"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Job description and requirements..."
              rows={4}
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="outline" className="">
              {editingJob ? "Update Job" : "Create Job"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  </div>
);

const JobListingTable = ({ JobsData, handleEdit, handleDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Job Details
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Company
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Posted
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {JobsData.map((job) => (
              <tr key={job._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {job.title}
                    </div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">
                      {job.description}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {job.company}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {job.location}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(job.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(job)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(job._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {JobsData.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            No jobs found. Create your first job listing!
          </p>
        </div>
      )}
    </div>
  );
};
