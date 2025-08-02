#Post

- id
- title
- image
- :slug
- createdAt
- updatedAt
- status: 1(approved) 2(pending) 3(rejected)
- hot: true | false
- content: JSON.string
- userId
- categoryId

#Category

- id
- title
- slug
- status: 1(approved) 2(pending)

#User

- id
- displayName
- email
- password
- avatar
- status: 1(active) 2(pending) 3(ban)
- role: 1(Admin) 2(Mod) 3(User)
- permission: "ADD_POST
- createdAt
