-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 24, 2025 at 04:03 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `rproper`
--

-- --------------------------------------------------------

--
-- Table structure for table `account`
--

CREATE TABLE `account` (
  `id` int(50) NOT NULL,
  `IDNumber` int(255) NOT NULL,
  `UserType` varchar(255) NOT NULL,
  `Password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `account`
--

INSERT INTO `account` (`id`, `IDNumber`, `UserType`, `Password`) VALUES
(1, 20202020, 'official', '20202020'),
(2, 21212121, 'user', '21212121'),
(3, 14141414, '20202020', '20202020'),
(5, 88888, '20202020', '20202020'),
(6, 111111, '20202020', '20202020'),
(7, 12345678, 'user', '12345678'),
(9, 12345679, '20202020', '20202020'),
(10, 44545454, '20202020', '20202020'),
(11, 2147483647, '20202020', '20202020'),
(12, 21212125, '20202020', '20202020'),
(14, 7878744, 'official', '20202020'),
(15, 88887455, 'user', '1222222222'),
(16, 88887777, 'user', '121112'),
(20, 10101022, 'user', '10101022'),
(21, 1234567890, 'user', '1234567890'),
(23, 21211111, 'user', '21211111'),
(26, 12311123, 'user', '1231112311112'),
(27, 1234, 'user', '12341234'),
(28, 77777771, 'user', '777777771'),
(29, 8785254, 'user', '85785246544'),
(30, 1111111112, 'user', '111111121'),
(31, 12212122, 'user', '11111122222');

-- --------------------------------------------------------

--
-- Table structure for table `c_infos`
--

CREATE TABLE `c_infos` (
  `id` int(11) NOT NULL,
  `IDNumber` varchar(50) NOT NULL,
  `gmail` varchar(100) DEFAULT NULL,
  `c_no` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `c_infos`
--

INSERT INTO `c_infos` (`id`, `IDNumber`, `gmail`, `c_no`) VALUES
(2, '21212121', 'd1dd@gmail.com', '0999999'),
(3, '7878744', 'ddd@gmail.com', '09056919279'),
(4, '20202020', '11200@gmail.com', '899885588'),
(5, '12212122', 'hadjiali.nor.amin.job@gmail.com', '212222');

-- --------------------------------------------------------

--
-- Table structure for table `families`
--

CREATE TABLE `families` (
  `id` int(11) NOT NULL,
  `family_name` varchar(100) NOT NULL,
  `head_id` int(11) NOT NULL,
  `spouse_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `families`
--

INSERT INTO `families` (`id`, `family_name`, `head_id`, `spouse_id`, `created_at`, `updated_at`) VALUES
(6, 'ALIN', 21212121, 20202020, '2025-09-06 12:25:39', '2025-09-14 12:42:46');

-- --------------------------------------------------------

--
-- Table structure for table `family_members`
--

CREATE TABLE `family_members` (
  `id` int(11) NOT NULL,
  `family_id` int(11) NOT NULL,
  `IDNumber` int(11) NOT NULL,
  `relation` varchar(200) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `family_members`
--

INSERT INTO `family_members` (`id`, `family_id`, `IDNumber`, `relation`, `created_at`, `updated_at`) VALUES
(7, 6, 14141414, 'son', '2025-09-06 12:32:15', '2025-09-06 12:32:15'),
(8, 6, 111111, 'son', '2025-09-06 12:32:32', '2025-09-06 12:34:09'),
(9, 6, 88888, 'Extention', '2025-09-12 12:33:48', '2025-09-12 12:33:48'),
(14, 6, 21212121, 'Head', '2025-09-14 12:42:46', '2025-09-14 12:42:46'),
(15, 6, 20202020, 'Spouse', '2025-09-14 12:42:46', '2025-09-14 12:42:46'),
(16, 6, 88888, '88', '2025-09-14 12:43:18', '2025-09-14 12:43:18');

-- --------------------------------------------------------

--
-- Table structure for table `images`
--

CREATE TABLE `images` (
  `id` int(11) NOT NULL,
  `IDNumber` varchar(50) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `file_path` varchar(500) NOT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `images`
--

INSERT INTO `images` (`id`, `IDNumber`, `file_name`, `file_path`, `uploaded_at`) VALUES
(1, '20202020', '1758629295281-537428752.png', 'uploads\\1758629295281-537428752.png', '2025-09-23 10:51:18'),
(2, 'undefined', '1758630977189-354239655.jpg', 'uploads\\1758630977189-354239655.jpg', '2025-09-23 12:36:17');

-- --------------------------------------------------------

--
-- Table structure for table `i_infos`
--

CREATE TABLE `i_infos` (
  `id` int(255) NOT NULL,
  `IDNumber` int(55) NOT NULL,
  `occupation` varchar(255) NOT NULL,
  `fmi` int(255) NOT NULL,
  `Placeofwork` varchar(200) NOT NULL,
  `Office` varchar(1000) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `i_infos`
--

INSERT INTO `i_infos` (`id`, `IDNumber`, `occupation`, `fmi`, `Placeofwork`, `Office`) VALUES
(2, 21212121, 'SOFTWARE DEVELOPER', 21000, '', '0'),
(3, 7878744, 'SOFTWARE DEVELOPER', 1000, 'Rorogagus', 'NAmen'),
(4, 20202020, 'Dev', 1000, 'marawi', 'marawi'),
(5, 12212122, 'Dev', 1000, 'marawi', 'marawi');

-- --------------------------------------------------------

--
-- Table structure for table `profile`
--

CREATE TABLE `profile` (
  `id` int(255) NOT NULL,
  `account_id` int(55) NOT NULL,
  `img` blob NOT NULL,
  `type` varchar(255) NOT NULL,
  `imagePath` varchar(10000) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `p_infos`
--

CREATE TABLE `p_infos` (
  `id` int(255) NOT NULL,
  `IDNumber` int(55) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `c_status` varchar(255) NOT NULL,
  `Age` int(11) NOT NULL,
  `DOB` date NOT NULL,
  `religion` varchar(1000) NOT NULL,
  `nationality` varchar(1000) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `p_infos`
--

INSERT INTO `p_infos` (`id`, `IDNumber`, `gender`, `c_status`, `Age`, `DOB`, `religion`, `nationality`) VALUES
(2, 20202020, 'qwert', 'single', 24, '2000-11-29', 'Islam', 'Filipino'),
(3, 7878744, 'male', 'Married', 24, '2000-11-29', '', ''),
(4, 12212122, 'qwert', 'single', 24, '2000-11-29', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(255) NOT NULL,
  `IDNumber` int(255) NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `middle_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `extension` varchar(255) NOT NULL,
  `Position` varchar(255) NOT NULL,
  `ResidentType` varchar(255) NOT NULL,
  `HouseNo` int(50) NOT NULL,
  `ZoneNo` int(50) NOT NULL,
  `record` int(50) NOT NULL,
  `RecordNAme` varchar(250) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `IDNumber`, `first_name`, `middle_name`, `last_name`, `extension`, `Position`, `ResidentType`, `HouseNo`, `ZoneNo`, `record`, `RecordNAme`) VALUES
(1, 20202020, 'qwerrrr', 'MAUNA', 'HADJI ALI', 'JR.', 'Resident', 'Permanent', 88, 1, 0, ''),
(2, 21212121, '2ss', '[value-4]', '[value-5]', 'jr', '22222', 'Permanent', 1, 1, 0, ''),
(3, 14141414, 'test111', 'rrrrrrr', 'eeeeee', 'N/A', 'SK Chairman', 'Temporary', 24, 2, 1, 'Conduct Record'),
(4, 88888, 'kjhb', 'rrrrrrr', 'eeeeee', 'N/A', 'SK Chairman', 'Temporary', 24, 1, 0, 'not Abiding rules'),
(5, 111111, 'kjhb', 'rrrrrrr', 'eeeeee', 'N/A', 'SK Chairman', 'Permanent', 24, 2, 1, 'Conduct Record'),
(6, 12345678, 'TEST', 'TEST', 'TEST', 'jr', 'Resident', 'Temporary', 44, 1, 0, ''),
(7, 12345679, 'TEST12', 'TEST', 'TEST', 'JR.', 'Resident', 'Temporary', 44, 2, 0, ''),
(8, 44545454, 'NOR-AMINqqqqqqq', 'MAUNA', 'HADJI ALI', 'JR.', 'Resident', 'Temporary', 24, 1, 0, ''),
(9, 1111111, 'NOR-AMIN', 'MAUNA', 'HADJI ALI', 'JR.', 'Resident', 'Permanent', 12, 1, 0, ''),
(10, 7878744, 'NOR-AMIN111111111111`11232', '', 'HADJI ALI', '', '11', 'Temporary', 11, 2, 1, ''),
(21212133, 88887455, 'NOR-AMIN', 'MAUNA', 'HADJI ALI', 'JR.', 'Resident', 'Permanent', 88, 1, 0, ''),
(21212134, 12212122, '7777', '10101022', '10101022', 'jr.', 'AminAli', 'Temporary', 88, 1, 1, 'Disciplinary Record');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `account`
--
ALTER TABLE `account`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `IDNumber` (`IDNumber`);

--
-- Indexes for table `c_infos`
--
ALTER TABLE `c_infos`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `families`
--
ALTER TABLE `families`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_head` (`head_id`),
  ADD KEY `fk_spouse` (`spouse_id`);

--
-- Indexes for table `family_members`
--
ALTER TABLE `family_members`
  ADD PRIMARY KEY (`id`),
  ADD KEY `family_id` (`family_id`);

--
-- Indexes for table `images`
--
ALTER TABLE `images`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `i_infos`
--
ALTER TABLE `i_infos`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `profile`
--
ALTER TABLE `profile`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `p_infos`
--
ALTER TABLE `p_infos`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_account_id` (`IDNumber`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `account`
--
ALTER TABLE `account`
  MODIFY `id` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `c_infos`
--
ALTER TABLE `c_infos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `families`
--
ALTER TABLE `families`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `family_members`
--
ALTER TABLE `family_members`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `images`
--
ALTER TABLE `images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `i_infos`
--
ALTER TABLE `i_infos`
  MODIFY `id` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `profile`
--
ALTER TABLE `profile`
  MODIFY `id` int(255) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `p_infos`
--
ALTER TABLE `p_infos`
  MODIFY `id` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21212135;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `families`
--
ALTER TABLE `families`
  ADD CONSTRAINT `fk_head` FOREIGN KEY (`head_id`) REFERENCES `user` (`IDNumber`),
  ADD CONSTRAINT `fk_spouse` FOREIGN KEY (`spouse_id`) REFERENCES `user` (`IDNumber`);

--
-- Constraints for table `family_members`
--
ALTER TABLE `family_members`
  ADD CONSTRAINT `family_members_ibfk_1` FOREIGN KEY (`family_id`) REFERENCES `families` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
