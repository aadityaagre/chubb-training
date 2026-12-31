using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal class Student
    {
        public int StudentId { get; set; }
        public string Name { get; set; }
        public int CourseId { get; set; }

        public Student(int studentId, string name, int courseId)
        {
            StudentId = studentId;
            Name = name;
            CourseId = courseId;
        }
    }

    internal class Course
    {
        public int CourseId { get; set; }
        public string CourseName { get; set; }

        public Course(int courseId, string courseName)
        {
            CourseId = courseId;
            CourseName = courseName;
        }
    }

    internal class JoinResult
    {
        public string StudentName { get; set; }
        public string CourseName { get; set; }

        public JoinResult(string studentName, string courseName)
        {
            StudentName = studentName;
            CourseName = courseName;
        }
    }

    internal static class Joins
    {
        public static void Demonstration()
        {
            List<Student> students = new List<Student>()
            {
                new Student(101, "Rahul", 1),
                new Student(102, "Priya", 2),
                new Student(103, "Amit", 1),
                new Student(104, "Sneha", 3),
                new Student(105, "Kiran", 5)
            };

            List<Course> courses = new List<Course>()
            {
                new Course(1, "C#"),
                new Course(2, "Angular"),
                new Course(3, "SQL"),
                new Course(4, "Python")
            };

            IEnumerable<JoinResult> innerJoinResult = students.Join(
                courses,
                student => student.CourseId,
                course => course.CourseId,
                (student, course) => new JoinResult(student.Name, course.CourseName)
            );

            Console.WriteLine("-- Inner Join --");
            foreach(JoinResult joinResult in innerJoinResult)
            {
                Console.WriteLine($"{joinResult.StudentName}: {joinResult.CourseName}");
            }

            IEnumerable<JoinResult> leftJoinResult = students.LeftJoin(
                courses,
                student => student.CourseId,
                course => course.CourseId,
                (student, course) => new JoinResult(student.Name, course?.CourseName ?? "Not Assigned")
            );

            Console.WriteLine("-- Left Join --");
            foreach (JoinResult joinResult in leftJoinResult)
            {
                Console.WriteLine($"{joinResult.StudentName}: {joinResult.CourseName}");
            }

            IEnumerable<IGrouping<int, Student>> groupedStudent = students.GroupBy(student => student.CourseId);

            foreach(IGrouping<int, Student> course in groupedStudent)
            {
                Console.WriteLine($"{course.Key}: {course.Count()}");
            }
        }
    }
}
