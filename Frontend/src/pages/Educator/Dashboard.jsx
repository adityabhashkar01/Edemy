import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { userData } = useSelector((state) => state.user);
  const { creatorCourseData } = useSelector((state) => state.course);

  const navigate = useNavigate();

  const courses = Array.isArray(creatorCourseData) ? creatorCourseData : [];

  const courseProgressData = courses.map((course) => ({
    course: course?.title ? course.title.slice(0, 12) : "....",
    lectures: Array.isArray(course?.lectures) ? course.lectures.length : 0,
  }));

  const studentEnrollmentData = courses.map((course) => ({
    course: course?.title ? course.title.slice(0, 12) : "....",
    students: Array.isArray(course?.enrolledStudents)
      ? course.enrolledStudents.length
      : 0,
  }));

  const totalCourses = courses.length;
  const totalLectures = courses.reduce(
    (acc, c) => acc + (Array.isArray(c.lectures) ? c.lectures.length : 0),
    0
  );
  const totalStudents = courses.reduce(
    (acc, c) =>
      acc + (Array.isArray(c.enrolledStudents) ? c.enrolledStudents.length : 0),
    0
  );

  const totalEarnings = courses.reduce((acc, c) => {
    const price = typeof c?.price === "number" ? c.price : 0;
    const count = Array.isArray(c?.enrolledStudents)
      ? c.enrolledStudents.length
      : 0;
    return acc + price * count;
  }, 0);

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-1 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="cursor-pointer"
            onClick={() => navigate("/")}
          >
            <i className="fa-solid fa-arrow-left h-5 w-5"></i>
            <p className="text-xl pb-2 font-medium">Back</p>
          </Button>
        </div>

        <Card className="mb-8">
          <CardContent className="p-6 flex items-center gap-4">
            <Avatar className="w-20 h-20 border-4 border-black">
              {userData?.photoUrl ? (
                <AvatarImage src={userData.photoUrl} alt={userData?.name} />
              ) : (
                <AvatarFallback className="text-2xl bg-gray-300">
                  {userData?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              )}
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">Welcome, {userData?.name} </h2>
              <p className="text-muted-foreground">{userData?.descriptions}</p>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Earnings</p>
                    <p className="text-xl font-semibold">
                      ₹{totalEarnings.toLocaleString("en-IN")}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Courses</p>
                    <p className="text-xl font-semibold">{totalCourses}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Lectures</p>
                    <p className="text-xl font-semibold">{totalLectures}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Students</p>
                    <p className="text-xl font-semibold">{totalStudents}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <Button onClick={() => navigate("/courses")}>View Courses</Button>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Course Progress (Lectures)</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  lectures: {
                    label: "Lectures",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="min-h-[200px] w-full"
              >
                <BarChart data={courseProgressData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="course"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <YAxis />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar
                    dataKey="lectures"
                    fill="var(--color-lectures)"
                    radius={4}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Student Enrollment</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  students: {
                    label: "Students",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="min-h-[200px] w-full"
              >
                <BarChart data={studentEnrollmentData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="course"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <YAxis />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar
                    dataKey="students"
                    fill="var(--color-students)"
                    radius={4}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
