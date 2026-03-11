CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  amount DECIMAL(10,2),
  description VARCHAR(255)
);

INSERT INTO transactions VALUES
(1,400,'groceries'),
(2,100,'class'),
(3,200,'other groceries'),
(4,10,'brownies');
