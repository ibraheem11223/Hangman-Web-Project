-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 23, 2024 at 10:28 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `student_table`
--

-- --------------------------------------------------------

--
-- Table structure for table `student_record`
--

CREATE TABLE `Words` (
  `words` = ['abubakar', 'football', 'pacifist', 'boots', 'gun', 'class',
'spiderman', 'cricket', 'game', 'hangaroo', 'project','alhamdulilah', 'web', 'programming', 
'goat', 'vscode', 'information', 'engineering', 'technology', 'ghost', 'table', 'house'];
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `student_record`
--

INSERT INTO `Words` (words) VALUES
('abubakar', 'football', 'pacifist', 'boots', 'gun', 'class',
'spiderman', 'cricket', 'game', 'hangaroo', 'project','alhamdulilah', 'web', 'programming', 
'goat', 'vscode', 'information', 'engineering', 'technology', 'ghost', 'table', 'house');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `student_record`

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
