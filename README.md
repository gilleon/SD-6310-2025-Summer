# SD-6310-2025-Summer


### Version Tagging Rules

- **Major update**  
  Include `BREAKING CHANGE:` in the commit message.

- **Minor update** (default)  
  Include `feat:` in the commit message.

- **Patch update**  
  Include `fix:` in the commit message.



### .env example for local development
- DATABASE_NAME=your_database_name
- USER_NAME=your_db_username
- PASSWORD=your_db_password (required, no default in dbSetup.js)
- HOST=localhost