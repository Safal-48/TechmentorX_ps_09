export class MemStorage {
  constructor() {
    this.users = [];
    this.courses = [];
    this.enrollments = [];
    this.userId = 1;
    this.courseId = 1;
    this.enrollmentId = 1;
  }

  // USERS
  async createUser({ username, password }) {
    const user = {
      id: this.userId++,
      username,
      password,
    };
    this.users.push(user);
    return user;
  }

  async getUser(id) {
    return this.users.find(u => u.id === id);
  }

  async getUserByUsername(username) {
    return this.users.find(u => u.username === username);
  }

  // COURSES
  async getCourses() {
    return this.courses;
  }

  async getCourse(id) {
    return this.courses.find(c => c.id === id);
  }

  async createCourse(course) {
    const newCourse = { id: this.courseId++, ...course };
    this.courses.push(newCourse);
    return newCourse;
  }

  // ENROLLMENTS
  async getEnrollments(userId) {
    return this.enrollments
      .filter(e => e.userId === userId)
      .map(e => ({
        ...e,
        course: this.courses.find(c => c.id === e.courseId),
      }));
  }

  async createEnrollment(userId, courseId) {
    const enrollment = {
      id: this.enrollmentId++,
      userId,
      courseId,
      progress: 0,
    };
    this.enrollments.push(enrollment);
    return enrollment;
  }

  async updateEnrollmentProgress(id, progress) {
    const enrollment = this.enrollments.find(e => e.id === id);
    if (!enrollment) throw new Error("Enrollment not found");
    enrollment.progress = progress;
    return enrollment;
  }
}

export const storage = new MemStorage();