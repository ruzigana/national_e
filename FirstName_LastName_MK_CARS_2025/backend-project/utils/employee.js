function sanitizeEmployeePayload(body) {
  const toNull = (value) => (value === '' || value === undefined ? null : value)

  const postId = toNull(body.PostID)
  const salary = toNull(body.Salary)

  return {
    PostID: postId === null ? null : Number(postId),
    FirstName: body.FirstName?.trim(),
    LastName: body.LastName?.trim(),
    Gender: toNull(body.Gender),
    DateOfBirth: toNull(body.DateOfBirth),
    Email: toNull(body.Email),
    PhoneNumber: toNull(body.PhoneNumber),
    Position: toNull(body.Position),
    HireDate: toNull(body.HireDate),
    Salary: salary === null ? null : Number(salary),
    Status: toNull(body.Status),
    Department: toNull(body.Department),
    Address: toNull(body.Address),
  }
}

module.exports = { sanitizeEmployeePayload }
