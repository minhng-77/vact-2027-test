/**
 * =============================================================================
 * DỮ LIỆU TRA CỨU & QUY ĐỔI ĐIỂM V-ACT 2026 (vact-lookup-data.js)
 * =============================================================================
 * Nguồn dữ liệu chính thức:
 *   1. Công văn 1540/ĐHQG-ĐT ngày 03/07/2026 của ĐHQG-HCM:
 *      - Bảng bách phân vị điểm V-ACT 2026 (100 mức, 1% đến 100%, 193,802 thí sinh).
 *      - Khung quy đổi tương đương sang điểm TN THPT 2026 cho 5 tổ hợp: A00, A01, B00, C00, D01.
 *   2. Danh sách 112 đơn vị sử dụng kết quả thi ĐGNL ĐHQG-HCM (8 thành viên ĐHQG-HCM,
 *      94 trường ĐH ngoài hệ thống, 10 trường Cao đẳng).
 * =============================================================================
 */

(function (global) {
  "use strict";

  const META = {
    source: "Công văn 1540/ĐHQG-ĐT ngày 03/07/2026 của ĐHQG-HCM",
    year: 2026,
    totalStudents: 193802,
    maxVact2026: 1139,
    minVact2026: 27,
    comboOrder: ["A00", "A01", "B00", "C00", "D01"]
  };

  const PERCENTILES_2026 = [{"p": 1, "count": 1954, "max": 1139, "min": 1004}, {"p": 2, "count": 1942, "max": 1003, "min": 978}, {"p": 3, "count": 1982, "max": 977, "min": 960}, {"p": 4, "count": 1843, "max": 959, "min": 946}, {"p": 5, "count": 1936, "max": 945, "min": 933}, {"p": 6, "count": 1891, "max": 932, "min": 922}, {"p": 7, "count": 2100, "max": 921, "min": 911}, {"p": 8, "count": 1820, "max": 910, "min": 902}, {"p": 9, "count": 2008, "max": 901, "min": 893}, {"p": 10, "count": 1877, "max": 892, "min": 885}, {"p": 11, "count": 1922, "max": 884, "min": 877}, {"p": 12, "count": 1843, "max": 876, "min": 870}, {"p": 13, "count": 2148, "max": 869, "min": 862}, {"p": 14, "count": 1753, "max": 861, "min": 856}, {"p": 15, "count": 1956, "max": 855, "min": 849}, {"p": 16, "count": 2129, "max": 848, "min": 842}, {"p": 17, "count": 1843, "max": 841, "min": 836}, {"p": 18, "count": 1864, "max": 835, "min": 830}, {"p": 19, "count": 1907, "max": 829, "min": 824}, {"p": 20, "count": 1897, "max": 823, "min": 818}, {"p": 21, "count": 1979, "max": 817, "min": 812}, {"p": 22, "count": 2082, "max": 811, "min": 806}, {"p": 23, "count": 2031, "max": 805, "min": 800}, {"p": 24, "count": 1759, "max": 799, "min": 795}, {"p": 25, "count": 1837, "max": 794, "min": 790}, {"p": 26, "count": 2166, "max": 789, "min": 784}, {"p": 27, "count": 1806, "max": 783, "min": 779}, {"p": 28, "count": 1920, "max": 778, "min": 774}, {"p": 29, "count": 1939, "max": 773, "min": 769}, {"p": 30, "count": 2078, "max": 768, "min": 764}, {"p": 31, "count": 1932, "max": 763, "min": 759}, {"p": 32, "count": 1935, "max": 758, "min": 754}, {"p": 33, "count": 1981, "max": 753, "min": 749}, {"p": 34, "count": 1635, "max": 748, "min": 745}, {"p": 35, "count": 2065, "max": 744, "min": 740}, {"p": 36, "count": 2036, "max": 739, "min": 735}, {"p": 37, "count": 2088, "max": 734, "min": 730}, {"p": 38, "count": 1690, "max": 729, "min": 726}, {"p": 39, "count": 2105, "max": 725, "min": 721}, {"p": 40, "count": 1706, "max": 720, "min": 717}, {"p": 41, "count": 2188, "max": 716, "min": 712}, {"p": 42, "count": 1758, "max": 711, "min": 708}, {"p": 43, "count": 2205, "max": 707, "min": 703}, {"p": 44, "count": 1655, "max": 702, "min": 699}, {"p": 45, "count": 2172, "max": 698, "min": 694}, {"p": 46, "count": 1791, "max": 693, "min": 690}, {"p": 47, "count": 1761, "max": 689, "min": 686}, {"p": 48, "count": 2233, "max": 685, "min": 681}, {"p": 49, "count": 1813, "max": 680, "min": 677}, {"p": 50, "count": 1808, "max": 676, "min": 673}, {"p": 51, "count": 2239, "max": 672, "min": 668}, {"p": 52, "count": 1859, "max": 667, "min": 664}, {"p": 53, "count": 1771, "max": 663, "min": 660}, {"p": 54, "count": 1806, "max": 659, "min": 656}, {"p": 55, "count": 2237, "max": 655, "min": 651}, {"p": 56, "count": 1829, "max": 650, "min": 647}, {"p": 57, "count": 1883, "max": 646, "min": 643}, {"p": 58, "count": 2241, "max": 642, "min": 638}, {"p": 59, "count": 1775, "max": 637, "min": 634}, {"p": 60, "count": 1797, "max": 633, "min": 630}, {"p": 61, "count": 2216, "max": 629, "min": 625}, {"p": 62, "count": 1766, "max": 624, "min": 621}, {"p": 63, "count": 1812, "max": 620, "min": 617}, {"p": 64, "count": 2207, "max": 616, "min": 612}, {"p": 65, "count": 1705, "max": 611, "min": 608}, {"p": 66, "count": 2181, "max": 607, "min": 603}, {"p": 67, "count": 1738, "max": 602, "min": 599}, {"p": 68, "count": 2170, "max": 598, "min": 594}, {"p": 69, "count": 1719, "max": 593, "min": 590}, {"p": 70, "count": 1731, "max": 589, "min": 586}, {"p": 71, "count": 2114, "max": 585, "min": 581}, {"p": 72, "count": 2110, "max": 580, "min": 576}, {"p": 73, "count": 1647, "max": 575, "min": 572}, {"p": 74, "count": 2037, "max": 571, "min": 567}, {"p": 75, "count": 1999, "max": 566, "min": 562}, {"p": 76, "count": 1973, "max": 561, "min": 557}, {"p": 77, "count": 1983, "max": 556, "min": 552}, {"p": 78, "count": 1899, "max": 551, "min": 547}, {"p": 79, "count": 1910, "max": 546, "min": 542}, {"p": 80, "count": 1901, "max": 541, "min": 537}, {"p": 81, "count": 1842, "max": 536, "min": 532}, {"p": 82, "count": 2149, "max": 531, "min": 526}, {"p": 83, "count": 1807, "max": 525, "min": 521}, {"p": 84, "count": 2023, "max": 520, "min": 515}, {"p": 85, "count": 1908, "max": 514, "min": 509}, {"p": 86, "count": 1869, "max": 508, "min": 503}, {"p": 87, "count": 1825, "max": 502, "min": 497}, {"p": 88, "count": 2127, "max": 496, "min": 490}, {"p": 89, "count": 2022, "max": 489, "min": 483}, {"p": 90, "count": 1867, "max": 482, "min": 476}, {"p": 91, "count": 1847, "max": 475, "min": 469}, {"p": 92, "count": 1918, "max": 468, "min": 461}, {"p": 93, "count": 2031, "max": 460, "min": 452}, {"p": 94, "count": 1852, "max": 451, "min": 443}, {"p": 95, "count": 1983, "max": 442, "min": 432}, {"p": 96, "count": 1999, "max": 431, "min": 419}, {"p": 97, "count": 1929, "max": 418, "min": 405}, {"p": 98, "count": 1887, "max": 404, "min": 387}, {"p": 99, "count": 1969, "max": 386, "min": 358}, {"p": 100, "count": 1924, "max": 357, "min": 27}];

  const CONVERSION_2026 = {"A00": {"code": "A00", "name": "Toán, Vật lí, Hóa học", "rows": [{"p": 1, "vactMax": 1108, "vactMin": 996, "thptMax": 29.75, "thptMin": 27.5}, {"p": 2, "vactMax": 995, "vactMin": 968, "thptMax": 27.25, "thptMin": 26.75}, {"p": 3, "vactMax": 967, "vactMin": 949, "thptMax": 26.7, "thptMin": 26.35}, {"p": 4, "vactMax": 948, "vactMin": 933, "thptMax": 26.25, "thptMin": 26.0}, {"p": 5, "vactMax": 932, "vactMin": 919, "thptMax": 25.85, "thptMin": 25.75}, {"p": 6, "vactMax": 918, "vactMin": 906, "thptMax": 25.6, "thptMin": 25.6}, {"p": 7, "vactMax": 905, "vactMin": 895, "thptMax": 25.5, "thptMin": 25.35}, {"p": 8, "vactMax": 894, "vactMin": 884, "thptMax": 25.25, "thptMin": 25.1}, {"p": 9, "vactMax": 883, "vactMin": 874, "thptMax": 25.0, "thptMin": 25.0}, {"p": 10, "vactMax": 873, "vactMin": 864, "thptMax": 24.95, "thptMin": 24.85}, {"p": 11, "vactMax": 863, "vactMin": 856, "thptMax": 24.75, "thptMin": 24.7}, {"p": 12, "vactMax": 855, "vactMin": 848, "thptMax": 24.6, "thptMin": 24.5}, {"p": 13, "vactMax": 847, "vactMin": 840, "thptMax": 24.45, "thptMin": 24.35}, {"p": 14, "vactMax": 839, "vactMin": 832, "thptMax": 24.25, "thptMin": 24.25}, {"p": 15, "vactMax": 831, "vactMin": 825, "thptMax": 24.2, "thptMin": 24.1}, {"p": 16, "vactMax": 824, "vactMin": 817, "thptMax": 24.0, "thptMin": 24.0}, {"p": 17, "vactMax": 816, "vactMin": 810, "thptMax": 23.95, "thptMin": 23.85}, {"p": 18, "vactMax": 809, "vactMin": 803, "thptMax": 23.75, "thptMin": 23.75}, {"p": 19, "vactMax": 802, "vactMin": 796, "thptMax": 23.7, "thptMin": 23.6}, {"p": 20, "vactMax": 795, "vactMin": 790, "thptMax": 23.5, "thptMin": 23.5}, {"p": 21, "vactMax": 789, "vactMin": 784, "thptMax": 23.45, "thptMin": 23.45}, {"p": 22, "vactMax": 783, "vactMin": 778, "thptMax": 23.35, "thptMin": 23.35}, {"p": 23, "vactMax": 777, "vactMin": 772, "thptMax": 23.25, "thptMin": 23.25}, {"p": 24, "vactMax": 771, "vactMin": 767, "thptMax": 23.2, "thptMin": 23.1}, {"p": 25, "vactMax": 766, "vactMin": 761, "thptMax": 23.0, "thptMin": 23.0}, {"p": 26, "vactMax": 760, "vactMin": 756, "thptMax": 22.95, "thptMin": 22.85}, {"p": 27, "vactMax": 755, "vactMin": 751, "thptMax": 22.75, "thptMin": 22.75}, {"p": 28, "vactMax": 750, "vactMin": 746, "thptMax": 22.7, "thptMin": 22.7}, {"p": 29, "vactMax": 745, "vactMin": 741, "thptMax": 22.6, "thptMin": 22.6}, {"p": 30, "vactMax": 740, "vactMin": 736, "thptMax": 22.5, "thptMin": 22.5}, {"p": 31, "vactMax": 735, "vactMin": 731, "thptMax": 22.45, "thptMin": 22.35}, {"p": 32, "vactMax": 730, "vactMin": 726, "thptMax": 22.25, "thptMin": 22.25}, {"p": 33, "vactMax": 725, "vactMin": 722, "thptMax": 22.2, "thptMin": 22.05}, {"p": 34, "vactMax": 721, "vactMin": 717, "thptMax": 22.0, "thptMin": 22.0}, {"p": 35, "vactMax": 716, "vactMin": 713, "thptMax": 21.95, "thptMin": 21.95}, {"p": 36, "vactMax": 712, "vactMin": 708, "thptMax": 21.85, "thptMin": 21.8}, {"p": 37, "vactMax": 707, "vactMin": 704, "thptMax": 21.75, "thptMin": 21.75}, {"p": 38, "vactMax": 703, "vactMin": 700, "thptMax": 21.7, "thptMin": 21.55}, {"p": 39, "vactMax": 699, "vactMin": 695, "thptMax": 21.5, "thptMin": 21.5}, {"p": 40, "vactMax": 694, "vactMin": 691, "thptMax": 21.45, "thptMin": 21.35}, {"p": 41, "vactMax": 690, "vactMin": 687, "thptMax": 21.3, "thptMin": 21.25}, {"p": 42, "vactMax": 686, "vactMin": 683, "thptMax": 21.2, "thptMin": 21.2}, {"p": 43, "vactMax": 682, "vactMin": 679, "thptMax": 21.1, "thptMin": 21.05}, {"p": 44, "vactMax": 678, "vactMin": 675, "thptMax": 21.0, "thptMin": 21.0}, {"p": 45, "vactMax": 674, "vactMin": 672, "thptMax": 20.95, "thptMin": 20.8}, {"p": 46, "vactMax": 671, "vactMin": 668, "thptMax": 20.75, "thptMin": 20.75}, {"p": 47, "vactMax": 667, "vactMin": 664, "thptMax": 20.7, "thptMin": 20.55}, {"p": 48, "vactMax": 663, "vactMin": 660, "thptMax": 20.5, "thptMin": 20.5}, {"p": 49, "vactMax": 659, "vactMin": 656, "thptMax": 20.45, "thptMin": 20.35}, {"p": 50, "vactMax": 655, "vactMin": 652, "thptMax": 20.3, "thptMin": 20.25}, {"p": 51, "vactMax": 651, "vactMin": 649, "thptMax": 20.2, "thptMin": 20.1}, {"p": 52, "vactMax": 648, "vactMin": 645, "thptMax": 20.05, "thptMin": 20.0}, {"p": 53, "vactMax": 644, "vactMin": 642, "thptMax": 19.95, "thptMin": 19.95}, {"p": 54, "vactMax": 641, "vactMin": 638, "thptMax": 19.85, "thptMin": 19.8}, {"p": 55, "vactMax": 637, "vactMin": 634, "thptMax": 19.75, "thptMin": 19.7}, {"p": 56, "vactMax": 633, "vactMin": 630, "thptMax": 19.6, "thptMin": 19.55}, {"p": 57, "vactMax": 629, "vactMin": 627, "thptMax": 19.5, "thptMin": 19.45}, {"p": 58, "vactMax": 626, "vactMin": 623, "thptMax": 19.35, "thptMin": 19.3}, {"p": 59, "vactMax": 622, "vactMin": 619, "thptMax": 19.25, "thptMin": 19.2}, {"p": 60, "vactMax": 618, "vactMin": 616, "thptMax": 19.15, "thptMin": 19.05}, {"p": 61, "vactMax": 615, "vactMin": 612, "thptMax": 19.0, "thptMin": 19.0}, {"p": 62, "vactMax": 611, "vactMin": 609, "thptMax": 18.95, "thptMin": 18.8}, {"p": 63, "vactMax": 608, "vactMin": 605, "thptMax": 18.75, "thptMin": 18.75}, {"p": 64, "vactMax": 604, "vactMin": 601, "thptMax": 18.7, "thptMin": 18.55}, {"p": 65, "vactMax": 600, "vactMin": 598, "thptMax": 18.5, "thptMin": 18.5}, {"p": 66, "vactMax": 597, "vactMin": 594, "thptMax": 18.45, "thptMin": 18.3}, {"p": 67, "vactMax": 593, "vactMin": 590, "thptMax": 18.25, "thptMin": 18.2}, {"p": 68, "vactMax": 589, "vactMin": 587, "thptMax": 18.1, "thptMin": 18.05}, {"p": 69, "vactMax": 586, "vactMin": 583, "thptMax": 18.0, "thptMin": 17.9}, {"p": 70, "vactMax": 582, "vactMin": 579, "thptMax": 17.85, "thptMin": 17.8}, {"p": 71, "vactMax": 578, "vactMin": 575, "thptMax": 17.75, "thptMin": 17.65}, {"p": 72, "vactMax": 574, "vactMin": 571, "thptMax": 17.6, "thptMin": 17.5}, {"p": 73, "vactMax": 570, "vactMin": 567, "thptMax": 17.45, "thptMin": 17.35}, {"p": 74, "vactMax": 566, "vactMin": 563, "thptMax": 17.3, "thptMin": 17.2}, {"p": 75, "vactMax": 562, "vactMin": 559, "thptMax": 17.15, "thptMin": 17.05}, {"p": 76, "vactMax": 558, "vactMin": 555, "thptMax": 17.0, "thptMin": 16.9}, {"p": 77, "vactMax": 554, "vactMin": 551, "thptMax": 16.85, "thptMin": 16.75}, {"p": 78, "vactMax": 550, "vactMin": 546, "thptMax": 16.7, "thptMin": 16.6}, {"p": 79, "vactMax": 545, "vactMin": 542, "thptMax": 16.55, "thptMin": 16.45}, {"p": 80, "vactMax": 541, "vactMin": 537, "thptMax": 16.4, "thptMin": 16.25}, {"p": 81, "vactMax": 536, "vactMin": 533, "thptMax": 16.2, "thptMin": 16.1}, {"p": 82, "vactMax": 532, "vactMin": 528, "thptMax": 16.05, "thptMin": 15.95}, {"p": 83, "vactMax": 527, "vactMin": 523, "thptMax": 15.9, "thptMin": 15.8}, {"p": 84, "vactMax": 522, "vactMin": 518, "thptMax": 15.75, "thptMin": 15.6}, {"p": 85, "vactMax": 517, "vactMin": 513, "thptMax": 15.55, "thptMin": 15.45}, {"p": 86, "vactMax": 512, "vactMin": 507, "thptMax": 15.4, "thptMin": 15.25}, {"p": 87, "vactMax": 506, "vactMin": 502, "thptMax": 15.2, "thptMin": 15.05}, {"p": 88, "vactMax": 501, "vactMin": 496, "thptMax": 15.0, "thptMin": 14.85}, {"p": 89, "vactMax": 495, "vactMin": 490, "thptMax": 14.8, "thptMin": 14.6}, {"p": 90, "vactMax": 489, "vactMin": 484, "thptMax": 14.55, "thptMin": 14.4}, {"p": 91, "vactMax": 483, "vactMin": 477, "thptMax": 14.35, "thptMin": 14.15}, {"p": 92, "vactMax": 476, "vactMin": 470, "thptMax": 14.1, "thptMin": 13.9}, {"p": 93, "vactMax": 469, "vactMin": 462, "thptMax": 13.85, "thptMin": 13.65}, {"p": 94, "vactMax": 461, "vactMin": 454, "thptMax": 13.6, "thptMin": 13.35}, {"p": 95, "vactMax": 453, "vactMin": 444, "thptMax": 13.3, "thptMin": 13.05}, {"p": 96, "vactMax": 443, "vactMin": 432, "thptMax": 13.0, "thptMin": 12.65}, {"p": 97, "vactMax": 431, "vactMin": 418, "thptMax": 12.6, "thptMin": 12.25}, {"p": 98, "vactMax": 417, "vactMin": 400, "thptMax": 12.2, "thptMin": 11.65}, {"p": 99, "vactMax": 399, "vactMin": 371, "thptMax": 11.6, "thptMin": 10.9}, {"p": 100, "vactMax": 370, "vactMin": 172, "thptMax": 10.85, "thptMin": 4.95}]}, "A01": {"code": "A01", "name": "Toán, Vật lí, Tiếng Anh", "rows": [{"p": 1, "vactMax": 1139, "vactMin": 1027, "thptMax": 29.25, "thptMin": 26.75}, {"p": 2, "vactMax": 1026, "vactMin": 1005, "thptMax": 26.6, "thptMin": 26.0}, {"p": 3, "vactMax": 1004, "vactMin": 990, "thptMax": 25.85, "thptMin": 25.5}, {"p": 4, "vactMax": 989, "vactMin": 977, "thptMax": 25.35, "thptMin": 25.1}, {"p": 5, "vactMax": 976, "vactMin": 967, "thptMax": 25.0, "thptMin": 24.85}, {"p": 6, "vactMax": 966, "vactMin": 958, "thptMax": 24.75, "thptMin": 24.6}, {"p": 7, "vactMax": 957, "vactMin": 950, "thptMax": 24.5, "thptMin": 24.35}, {"p": 8, "vactMax": 949, "vactMin": 942, "thptMax": 24.25, "thptMin": 24.1}, {"p": 9, "vactMax": 941, "vactMin": 935, "thptMax": 24.0, "thptMin": 23.85}, {"p": 10, "vactMax": 934, "vactMin": 928, "thptMax": 23.75, "thptMin": 23.75}, {"p": 11, "vactMax": 927, "vactMin": 922, "thptMax": 23.6, "thptMin": 23.5}, {"p": 12, "vactMax": 921, "vactMin": 916, "thptMax": 23.35, "thptMin": 23.35}, {"p": 13, "vactMax": 915, "vactMin": 910, "thptMax": 23.25, "thptMin": 23.25}, {"p": 14, "vactMax": 909, "vactMin": 904, "thptMax": 23.1, "thptMin": 23.0}, {"p": 15, "vactMax": 903, "vactMin": 899, "thptMax": 22.95, "thptMin": 22.85}, {"p": 16, "vactMax": 898, "vactMin": 893, "thptMax": 22.75, "thptMin": 22.75}, {"p": 17, "vactMax": 892, "vactMin": 888, "thptMax": 22.7, "thptMin": 22.6}, {"p": 18, "vactMax": 887, "vactMin": 883, "thptMax": 22.5, "thptMin": 22.35}, {"p": 19, "vactMax": 882, "vactMin": 878, "thptMax": 22.25, "thptMin": 22.25}, {"p": 20, "vactMax": 877, "vactMin": 874, "thptMax": 22.1, "thptMin": 22.1}, {"p": 21, "vactMax": 873, "vactMin": 869, "thptMax": 22.0, "thptMin": 22.0}, {"p": 22, "vactMax": 868, "vactMin": 865, "thptMax": 21.95, "thptMin": 21.85}, {"p": 23, "vactMax": 864, "vactMin": 860, "thptMax": 21.75, "thptMin": 21.75}, {"p": 24, "vactMax": 859, "vactMin": 856, "thptMax": 21.7, "thptMin": 21.6}, {"p": 25, "vactMax": 855, "vactMin": 851, "thptMax": 21.5, "thptMin": 21.5}, {"p": 26, "vactMax": 850, "vactMin": 847, "thptMax": 21.45, "thptMin": 21.35}, {"p": 27, "vactMax": 846, "vactMin": 842, "thptMax": 21.25, "thptMin": 21.25}, {"p": 28, "vactMax": 841, "vactMin": 838, "thptMax": 21.2, "thptMin": 21.1}, {"p": 29, "vactMax": 837, "vactMin": 834, "thptMax": 21.0, "thptMin": 21.0}, {"p": 30, "vactMax": 833, "vactMin": 829, "thptMax": 20.95, "thptMin": 20.85}, {"p": 31, "vactMax": 828, "vactMin": 825, "thptMax": 20.75, "thptMin": 20.75}, {"p": 32, "vactMax": 824, "vactMin": 821, "thptMax": 20.7, "thptMin": 20.6}, {"p": 33, "vactMax": 820, "vactMin": 816, "thptMax": 20.5, "thptMin": 20.5}, {"p": 34, "vactMax": 815, "vactMin": 812, "thptMax": 20.45, "thptMin": 20.35}, {"p": 35, "vactMax": 811, "vactMin": 809, "thptMax": 20.25, "thptMin": 20.25}, {"p": 36, "vactMax": 808, "vactMin": 805, "thptMax": 20.2, "thptMin": 20.2}, {"p": 37, "vactMax": 804, "vactMin": 800, "thptMax": 20.1, "thptMin": 20.1}, {"p": 38, "vactMax": 799, "vactMin": 797, "thptMax": 20.0, "thptMin": 20.0}, {"p": 39, "vactMax": 796, "vactMin": 793, "thptMax": 19.95, "thptMin": 19.8}, {"p": 40, "vactMax": 792, "vactMin": 789, "thptMax": 19.75, "thptMin": 19.75}, {"p": 41, "vactMax": 788, "vactMin": 785, "thptMax": 19.7, "thptMin": 19.6}, {"p": 42, "vactMax": 784, "vactMin": 781, "thptMax": 19.5, "thptMin": 19.5}, {"p": 43, "vactMax": 780, "vactMin": 777, "thptMax": 19.45, "thptMin": 19.35}, {"p": 44, "vactMax": 776, "vactMin": 773, "thptMax": 19.25, "thptMin": 19.25}, {"p": 45, "vactMax": 772, "vactMin": 769, "thptMax": 19.2, "thptMin": 19.1}, {"p": 46, "vactMax": 768, "vactMin": 765, "thptMax": 19.05, "thptMin": 19.05}, {"p": 47, "vactMax": 764, "vactMin": 762, "thptMax": 19.0, "thptMin": 18.95}, {"p": 48, "vactMax": 761, "vactMin": 757, "thptMax": 18.85, "thptMin": 18.8}, {"p": 49, "vactMax": 756, "vactMin": 753, "thptMax": 18.75, "thptMin": 18.75}, {"p": 50, "vactMax": 752, "vactMin": 749, "thptMax": 18.7, "thptMin": 18.55}, {"p": 51, "vactMax": 748, "vactMin": 746, "thptMax": 18.5, "thptMin": 18.5}, {"p": 52, "vactMax": 745, "vactMin": 742, "thptMax": 18.45, "thptMin": 18.35}, {"p": 53, "vactMax": 741, "vactMin": 738, "thptMax": 18.25, "thptMin": 18.25}, {"p": 54, "vactMax": 737, "vactMin": 734, "thptMax": 18.2, "thptMin": 18.2}, {"p": 55, "vactMax": 733, "vactMin": 730, "thptMax": 18.1, "thptMin": 18.05}, {"p": 56, "vactMax": 729, "vactMin": 726, "thptMax": 18.0, "thptMin": 18.0}, {"p": 57, "vactMax": 725, "vactMin": 722, "thptMax": 17.95, "thptMin": 17.8}, {"p": 58, "vactMax": 721, "vactMin": 718, "thptMax": 17.75, "thptMin": 17.75}, {"p": 59, "vactMax": 717, "vactMin": 714, "thptMax": 17.7, "thptMin": 17.55}, {"p": 60, "vactMax": 713, "vactMin": 710, "thptMax": 17.5, "thptMin": 17.5}, {"p": 61, "vactMax": 709, "vactMin": 706, "thptMax": 17.45, "thptMin": 17.35}, {"p": 62, "vactMax": 705, "vactMin": 702, "thptMax": 17.25, "thptMin": 17.25}, {"p": 63, "vactMax": 701, "vactMin": 697, "thptMax": 17.2, "thptMin": 17.1}, {"p": 64, "vactMax": 696, "vactMin": 693, "thptMax": 17.05, "thptMin": 17.0}, {"p": 65, "vactMax": 692, "vactMin": 689, "thptMax": 16.95, "thptMin": 16.95}, {"p": 66, "vactMax": 688, "vactMin": 684, "thptMax": 16.85, "thptMin": 16.8}, {"p": 67, "vactMax": 683, "vactMin": 680, "thptMax": 16.75, "thptMin": 16.7}, {"p": 68, "vactMax": 679, "vactMin": 676, "thptMax": 16.6, "thptMin": 16.55}, {"p": 69, "vactMax": 675, "vactMin": 671, "thptMax": 16.5, "thptMin": 16.45}, {"p": 70, "vactMax": 670, "vactMin": 667, "thptMax": 16.35, "thptMin": 16.3}, {"p": 71, "vactMax": 666, "vactMin": 662, "thptMax": 16.25, "thptMin": 16.25}, {"p": 72, "vactMax": 661, "vactMin": 657, "thptMax": 16.2, "thptMin": 16.05}, {"p": 73, "vactMax": 656, "vactMin": 653, "thptMax": 16.0, "thptMin": 15.95}, {"p": 74, "vactMax": 652, "vactMin": 648, "thptMax": 15.85, "thptMin": 15.8}, {"p": 75, "vactMax": 647, "vactMin": 643, "thptMax": 15.75, "thptMin": 15.7}, {"p": 76, "vactMax": 642, "vactMin": 639, "thptMax": 15.6, "thptMin": 15.55}, {"p": 77, "vactMax": 638, "vactMin": 633, "thptMax": 15.5, "thptMin": 15.45}, {"p": 78, "vactMax": 632, "vactMin": 628, "thptMax": 15.35, "thptMin": 15.3}, {"p": 79, "vactMax": 627, "vactMin": 623, "thptMax": 15.25, "thptMin": 15.15}, {"p": 80, "vactMax": 622, "vactMin": 618, "thptMax": 15.1, "thptMin": 15.0}, {"p": 81, "vactMax": 617, "vactMin": 612, "thptMax": 14.95, "thptMin": 14.85}, {"p": 82, "vactMax": 611, "vactMin": 606, "thptMax": 14.8, "thptMin": 14.75}, {"p": 83, "vactMax": 605, "vactMin": 601, "thptMax": 14.7, "thptMin": 14.55}, {"p": 84, "vactMax": 600, "vactMin": 595, "thptMax": 14.5, "thptMin": 14.45}, {"p": 85, "vactMax": 594, "vactMin": 588, "thptMax": 14.35, "thptMin": 14.3}, {"p": 86, "vactMax": 587, "vactMin": 582, "thptMax": 14.25, "thptMin": 14.1}, {"p": 87, "vactMax": 581, "vactMin": 575, "thptMax": 14.05, "thptMin": 14.0}, {"p": 88, "vactMax": 574, "vactMin": 568, "thptMax": 13.95, "thptMin": 13.8}, {"p": 89, "vactMax": 567, "vactMin": 560, "thptMax": 13.75, "thptMin": 13.6}, {"p": 90, "vactMax": 559, "vactMin": 552, "thptMax": 13.55, "thptMin": 13.45}, {"p": 91, "vactMax": 551, "vactMin": 544, "thptMax": 13.35, "thptMin": 13.25}, {"p": 92, "vactMax": 543, "vactMin": 535, "thptMax": 13.2, "thptMin": 13.0}, {"p": 93, "vactMax": 534, "vactMin": 526, "thptMax": 12.95, "thptMin": 12.8}, {"p": 94, "vactMax": 525, "vactMin": 515, "thptMax": 12.75, "thptMin": 12.55}, {"p": 95, "vactMax": 514, "vactMin": 503, "thptMax": 12.5, "thptMin": 12.3}, {"p": 96, "vactMax": 502, "vactMin": 490, "thptMax": 12.25, "thptMin": 12.0}, {"p": 97, "vactMax": 489, "vactMin": 473, "thptMax": 11.95, "thptMin": 11.7}, {"p": 98, "vactMax": 472, "vactMin": 452, "thptMax": 11.6, "thptMin": 11.2}, {"p": 99, "vactMax": 451, "vactMin": 420, "thptMax": 11.15, "thptMin": 10.55}, {"p": 100, "vactMax": 419, "vactMin": 27, "thptMax": 10.5, "thptMin": 5.95}]}, "B00": {"code": "B00", "name": "Toán, Hóa học, Sinh học", "rows": [{"p": 1, "vactMax": 1127, "vactMin": 1004, "thptMax": 30.0, "thptMin": 28.5}, {"p": 2, "vactMax": 1003, "vactMin": 983, "thptMax": 28.25, "thptMin": 27.6}, {"p": 3, "vactMax": 982, "vactMin": 967, "thptMax": 27.5, "thptMin": 27.25}, {"p": 4, "vactMax": 966, "vactMin": 953, "thptMax": 27.1, "thptMin": 26.85}, {"p": 5, "vactMax": 952, "vactMin": 941, "thptMax": 26.75, "thptMin": 26.6}, {"p": 6, "vactMax": 940, "vactMin": 932, "thptMax": 26.5, "thptMin": 26.35}, {"p": 7, "vactMax": 931, "vactMin": 923, "thptMax": 26.25, "thptMin": 26.1}, {"p": 8, "vactMax": 922, "vactMin": 914, "thptMax": 26.0, "thptMin": 25.85}, {"p": 9, "vactMax": 913, "vactMin": 905, "thptMax": 25.75, "thptMin": 25.75}, {"p": 10, "vactMax": 904, "vactMin": 897, "thptMax": 25.6, "thptMin": 25.5}, {"p": 11, "vactMax": 896, "vactMin": 890, "thptMax": 25.35, "thptMin": 25.35}, {"p": 12, "vactMax": 889, "vactMin": 882, "thptMax": 25.25, "thptMin": 25.1}, {"p": 13, "vactMax": 881, "vactMin": 876, "thptMax": 25.0, "thptMin": 25.0}, {"p": 14, "vactMax": 875, "vactMin": 870, "thptMax": 24.85, "thptMin": 24.85}, {"p": 15, "vactMax": 869, "vactMin": 863, "thptMax": 24.75, "thptMin": 24.75}, {"p": 16, "vactMax": 862, "vactMin": 857, "thptMax": 24.7, "thptMin": 24.6}, {"p": 17, "vactMax": 856, "vactMin": 851, "thptMax": 24.5, "thptMin": 24.5}, {"p": 18, "vactMax": 850, "vactMin": 846, "thptMax": 24.45, "thptMin": 24.35}, {"p": 19, "vactMax": 845, "vactMin": 841, "thptMax": 24.25, "thptMin": 24.1}, {"p": 20, "vactMax": 840, "vactMin": 835, "thptMax": 24.0, "thptMin": 24.0}, {"p": 21, "vactMax": 834, "vactMin": 829, "thptMax": 23.85, "thptMin": 23.85}, {"p": 22, "vactMax": 828, "vactMin": 824, "thptMax": 23.75, "thptMin": 23.75}, {"p": 23, "vactMax": 823, "vactMin": 818, "thptMax": 23.7, "thptMin": 23.7}, {"p": 24, "vactMax": 817, "vactMin": 812, "thptMax": 23.6, "thptMin": 23.6}, {"p": 25, "vactMax": 811, "vactMin": 807, "thptMax": 23.5, "thptMin": 23.5}, {"p": 26, "vactMax": 806, "vactMin": 802, "thptMax": 23.45, "thptMin": 23.35}, {"p": 27, "vactMax": 801, "vactMin": 796, "thptMax": 23.25, "thptMin": 23.25}, {"p": 28, "vactMax": 795, "vactMin": 790, "thptMax": 23.2, "thptMin": 23.1}, {"p": 29, "vactMax": 789, "vactMin": 786, "thptMax": 23.0, "thptMin": 23.0}, {"p": 30, "vactMax": 785, "vactMin": 780, "thptMax": 22.95, "thptMin": 22.95}, {"p": 31, "vactMax": 779, "vactMin": 775, "thptMax": 22.85, "thptMin": 22.85}, {"p": 32, "vactMax": 774, "vactMin": 769, "thptMax": 22.75, "thptMin": 22.75}, {"p": 33, "vactMax": 768, "vactMin": 765, "thptMax": 22.7, "thptMin": 22.6}, {"p": 34, "vactMax": 764, "vactMin": 760, "thptMax": 22.5, "thptMin": 22.5}, {"p": 35, "vactMax": 759, "vactMin": 755, "thptMax": 22.45, "thptMin": 22.3}, {"p": 36, "vactMax": 754, "vactMin": 750, "thptMax": 22.25, "thptMin": 22.25}, {"p": 37, "vactMax": 749, "vactMin": 745, "thptMax": 22.2, "thptMin": 22.2}, {"p": 38, "vactMax": 744, "vactMin": 739, "thptMax": 22.1, "thptMin": 22.1}, {"p": 39, "vactMax": 738, "vactMin": 734, "thptMax": 22.0, "thptMin": 21.95}, {"p": 40, "vactMax": 733, "vactMin": 729, "thptMax": 21.85, "thptMin": 21.8}, {"p": 41, "vactMax": 728, "vactMin": 724, "thptMax": 21.75, "thptMin": 21.75}, {"p": 42, "vactMax": 723, "vactMin": 719, "thptMax": 21.7, "thptMin": 21.55}, {"p": 43, "vactMax": 718, "vactMin": 714, "thptMax": 21.5, "thptMin": 21.5}, {"p": 44, "vactMax": 713, "vactMin": 710, "thptMax": 21.45, "thptMin": 21.35}, {"p": 45, "vactMax": 709, "vactMin": 706, "thptMax": 21.3, "thptMin": 21.25}, {"p": 46, "vactMax": 705, "vactMin": 701, "thptMax": 21.2, "thptMin": 21.1}, {"p": 47, "vactMax": 700, "vactMin": 697, "thptMax": 21.0, "thptMin": 21.0}, {"p": 48, "vactMax": 696, "vactMin": 692, "thptMax": 20.95, "thptMin": 20.95}, {"p": 49, "vactMax": 691, "vactMin": 687, "thptMax": 20.85, "thptMin": 20.8}, {"p": 50, "vactMax": 686, "vactMin": 683, "thptMax": 20.75, "thptMin": 20.75}, {"p": 51, "vactMax": 682, "vactMin": 678, "thptMax": 20.7, "thptMin": 20.6}, {"p": 52, "vactMax": 677, "vactMin": 674, "thptMax": 20.55, "thptMin": 20.5}, {"p": 53, "vactMax": 673, "vactMin": 670, "thptMax": 20.45, "thptMin": 20.35}, {"p": 54, "vactMax": 669, "vactMin": 665, "thptMax": 20.25, "thptMin": 20.25}, {"p": 55, "vactMax": 664, "vactMin": 661, "thptMax": 20.2, "thptMin": 20.2}, {"p": 56, "vactMax": 660, "vactMin": 657, "thptMax": 20.1, "thptMin": 20.05}, {"p": 57, "vactMax": 656, "vactMin": 653, "thptMax": 20.0, "thptMin": 19.95}, {"p": 58, "vactMax": 652, "vactMin": 649, "thptMax": 19.85, "thptMin": 19.8}, {"p": 59, "vactMax": 648, "vactMin": 644, "thptMax": 19.75, "thptMin": 19.7}, {"p": 60, "vactMax": 643, "vactMin": 640, "thptMax": 19.6, "thptMin": 19.55}, {"p": 61, "vactMax": 639, "vactMin": 636, "thptMax": 19.5, "thptMin": 19.45}, {"p": 62, "vactMax": 635, "vactMin": 631, "thptMax": 19.35, "thptMin": 19.3}, {"p": 63, "vactMax": 630, "vactMin": 628, "thptMax": 19.25, "thptMin": 19.2}, {"p": 64, "vactMax": 627, "vactMin": 623, "thptMax": 19.1, "thptMin": 19.05}, {"p": 65, "vactMax": 622, "vactMin": 619, "thptMax": 19.0, "thptMin": 18.95}, {"p": 66, "vactMax": 618, "vactMin": 615, "thptMax": 18.9, "thptMin": 18.8}, {"p": 67, "vactMax": 614, "vactMin": 610, "thptMax": 18.75, "thptMin": 18.75}, {"p": 68, "vactMax": 609, "vactMin": 605, "thptMax": 18.7, "thptMin": 18.55}, {"p": 69, "vactMax": 604, "vactMin": 601, "thptMax": 18.5, "thptMin": 18.45}, {"p": 70, "vactMax": 600, "vactMin": 597, "thptMax": 18.35, "thptMin": 18.25}, {"p": 71, "vactMax": 596, "vactMin": 592, "thptMax": 18.2, "thptMin": 18.1}, {"p": 72, "vactMax": 591, "vactMin": 588, "thptMax": 18.05, "thptMin": 18.0}, {"p": 73, "vactMax": 587, "vactMin": 583, "thptMax": 17.95, "thptMin": 17.8}, {"p": 74, "vactMax": 582, "vactMin": 579, "thptMax": 17.75, "thptMin": 17.65}, {"p": 75, "vactMax": 578, "vactMin": 575, "thptMax": 17.6, "thptMin": 17.55}, {"p": 76, "vactMax": 574, "vactMin": 569, "thptMax": 17.5, "thptMin": 17.45}, {"p": 77, "vactMax": 568, "vactMin": 565, "thptMax": 17.35, "thptMin": 17.25}, {"p": 78, "vactMax": 564, "vactMin": 560, "thptMax": 17.2, "thptMin": 17.05}, {"p": 79, "vactMax": 559, "vactMin": 555, "thptMax": 17.0, "thptMin": 16.95}, {"p": 80, "vactMax": 554, "vactMin": 550, "thptMax": 16.85, "thptMin": 16.75}, {"p": 81, "vactMax": 549, "vactMin": 544, "thptMax": 16.7, "thptMin": 16.6}, {"p": 82, "vactMax": 543, "vactMin": 540, "thptMax": 16.55, "thptMin": 16.4}, {"p": 83, "vactMax": 539, "vactMin": 535, "thptMax": 16.35, "thptMin": 16.25}, {"p": 84, "vactMax": 534, "vactMin": 530, "thptMax": 16.2, "thptMin": 16.1}, {"p": 85, "vactMax": 529, "vactMin": 523, "thptMax": 16.05, "thptMin": 15.95}, {"p": 86, "vactMax": 522, "vactMin": 517, "thptMax": 15.85, "thptMin": 15.75}, {"p": 87, "vactMax": 516, "vactMin": 510, "thptMax": 15.7, "thptMin": 15.6}, {"p": 88, "vactMax": 509, "vactMin": 504, "thptMax": 15.55, "thptMin": 15.4}, {"p": 89, "vactMax": 503, "vactMin": 497, "thptMax": 15.35, "thptMin": 15.25}, {"p": 90, "vactMax": 496, "vactMin": 491, "thptMax": 15.2, "thptMin": 15.0}, {"p": 91, "vactMax": 490, "vactMin": 482, "thptMax": 14.95, "thptMin": 14.8}, {"p": 92, "vactMax": 481, "vactMin": 475, "thptMax": 14.75, "thptMin": 14.55}, {"p": 93, "vactMax": 474, "vactMin": 467, "thptMax": 14.5, "thptMin": 14.25}, {"p": 94, "vactMax": 466, "vactMin": 457, "thptMax": 14.2, "thptMin": 13.95}, {"p": 95, "vactMax": 456, "vactMin": 446, "thptMax": 13.9, "thptMin": 13.6}, {"p": 96, "vactMax": 445, "vactMin": 434, "thptMax": 13.55, "thptMin": 13.25}, {"p": 97, "vactMax": 433, "vactMin": 418, "thptMax": 13.2, "thptMin": 12.8}, {"p": 98, "vactMax": 417, "vactMin": 401, "thptMax": 12.75, "thptMin": 12.25}, {"p": 99, "vactMax": 400, "vactMin": 367, "thptMax": 12.2, "thptMin": 11.45}, {"p": 100, "vactMax": 366, "vactMin": 203, "thptMax": 11.4, "thptMin": 7.5}]}, "C00": {"code": "C00", "name": "Ngữ văn, Lịch sử, Địa lí", "rows": [{"p": 1, "vactMax": 956, "vactMin": 805, "thptMax": 28.0, "thptMin": 25.85}, {"p": 2, "vactMax": 804, "vactMin": 754, "thptMax": 25.75, "thptMin": 25.35}, {"p": 3, "vactMax": 753, "vactMin": 730, "thptMax": 25.25, "thptMin": 25.0}, {"p": 4, "vactMax": 729, "vactMin": 711, "thptMax": 24.85, "thptMin": 24.75}, {"p": 5, "vactMax": 710, "vactMin": 698, "thptMax": 24.6, "thptMin": 24.45}, {"p": 6, "vactMax": 697, "vactMin": 687, "thptMax": 24.35, "thptMin": 24.25}, {"p": 7, "vactMax": 686, "vactMin": 676, "thptMax": 24.2, "thptMin": 24.0}, {"p": 8, "vactMax": 675, "vactMin": 667, "thptMax": 23.95, "thptMin": 23.83}, {"p": 9, "vactMax": 666, "vactMin": 659, "thptMax": 23.75, "thptMin": 23.6}, {"p": 10, "vactMax": 658, "vactMin": 651, "thptMax": 23.5, "thptMin": 23.5}, {"p": 11, "vactMax": 650, "vactMin": 644, "thptMax": 23.45, "thptMin": 23.33}, {"p": 12, "vactMax": 643, "vactMin": 638, "thptMax": 23.25, "thptMin": 23.25}, {"p": 13, "vactMax": 637, "vactMin": 633, "thptMax": 23.2, "thptMin": 23.08}, {"p": 14, "vactMax": 632, "vactMin": 627, "thptMax": 23.0, "thptMin": 23.0}, {"p": 15, "vactMax": 626, "vactMin": 622, "thptMax": 22.95, "thptMin": 22.85}, {"p": 16, "vactMax": 621, "vactMin": 617, "thptMax": 22.75, "thptMin": 22.75}, {"p": 17, "vactMax": 616, "vactMin": 611, "thptMax": 22.7, "thptMin": 22.6}, {"p": 18, "vactMax": 610, "vactMin": 607, "thptMax": 22.5, "thptMin": 22.5}, {"p": 19, "vactMax": 606, "vactMin": 602, "thptMax": 22.45, "thptMin": 22.45}, {"p": 20, "vactMax": 601, "vactMin": 598, "thptMax": 22.35, "thptMin": 22.3}, {"p": 21, "vactMax": 597, "vactMin": 594, "thptMax": 22.25, "thptMin": 22.25}, {"p": 22, "vactMax": 593, "vactMin": 590, "thptMax": 22.2, "thptMin": 22.1}, {"p": 23, "vactMax": 589, "vactMin": 586, "thptMax": 22.0, "thptMin": 22.0}, {"p": 24, "vactMax": 585, "vactMin": 583, "thptMax": 21.95, "thptMin": 21.95}, {"p": 25, "vactMax": 582, "vactMin": 579, "thptMax": 21.85, "thptMin": 21.78}, {"p": 26, "vactMax": 578, "vactMin": 576, "thptMax": 21.75, "thptMin": 21.75}, {"p": 27, "vactMax": 575, "vactMin": 573, "thptMax": 21.7, "thptMin": 21.6}, {"p": 28, "vactMax": 572, "vactMin": 570, "thptMax": 21.58, "thptMin": 21.55}, {"p": 29, "vactMax": 569, "vactMin": 567, "thptMax": 21.5, "thptMin": 21.5}, {"p": 30, "vactMax": 566, "vactMin": 563, "thptMax": 21.45, "thptMin": 21.35}, {"p": 31, "vactMax": 562, "vactMin": 561, "thptMax": 21.33, "thptMin": 21.3}, {"p": 32, "vactMax": 560, "vactMin": 558, "thptMax": 21.25, "thptMin": 21.25}, {"p": 33, "vactMax": 557, "vactMin": 555, "thptMax": 21.2, "thptMin": 21.1}, {"p": 34, "vactMax": 554, "vactMin": 551, "thptMax": 21.05, "thptMin": 21.0}, {"p": 35, "vactMax": 550, "vactMin": 548, "thptMax": 20.95, "thptMin": 20.95}, {"p": 36, "vactMax": 547, "vactMin": 545, "thptMax": 20.85, "thptMin": 20.8}, {"p": 37, "vactMax": 544, "vactMin": 542, "thptMax": 20.75, "thptMin": 20.75}, {"p": 38, "vactMax": 541, "vactMin": 540, "thptMax": 20.7, "thptMin": 20.7}, {"p": 39, "vactMax": 539, "vactMin": 537, "thptMax": 20.6, "thptMin": 20.52}, {"p": 40, "vactMax": 536, "vactMin": 535, "thptMax": 20.5, "thptMin": 20.5}, {"p": 41, "vactMax": 534, "vactMin": 532, "thptMax": 20.45, "thptMin": 20.42}, {"p": 42, "vactMax": 531, "vactMin": 529, "thptMax": 20.35, "thptMin": 20.3}, {"p": 43, "vactMax": 528, "vactMin": 526, "thptMax": 20.25, "thptMin": 20.25}, {"p": 44, "vactMax": 525, "vactMin": 524, "thptMax": 20.2, "thptMin": 20.1}, {"p": 45, "vactMax": 523, "vactMin": 522, "thptMax": 20.08, "thptMin": 20.05}, {"p": 46, "vactMax": 521, "vactMin": 520, "thptMax": 20.0, "thptMin": 20.0}, {"p": 47, "vactMax": 519, "vactMin": 517, "thptMax": 19.95, "thptMin": 19.85}, {"p": 48, "vactMax": 516, "vactMin": 515, "thptMax": 19.8, "thptMin": 19.8}, {"p": 49, "vactMax": 514, "vactMin": 512, "thptMax": 19.75, "thptMin": 19.75}, {"p": 50, "vactMax": 511, "vactMin": 509, "thptMax": 19.7, "thptMin": 19.6}, {"p": 51, "vactMax": 508, "vactMin": 506, "thptMax": 19.55, "thptMin": 19.53}, {"p": 52, "vactMax": 505, "vactMin": 504, "thptMax": 19.5, "thptMin": 19.5}, {"p": 53, "vactMax": 503, "vactMin": 501, "thptMax": 19.45, "thptMin": 19.35}, {"p": 54, "vactMax": 500, "vactMin": 499, "thptMax": 19.3, "thptMin": 19.27}, {"p": 55, "vactMax": 498, "vactMin": 496, "thptMax": 19.25, "thptMin": 19.25}, {"p": 56, "vactMax": 495, "vactMin": 494, "thptMax": 19.2, "thptMin": 19.1}, {"p": 57, "vactMax": 493, "vactMin": 491, "thptMax": 19.05, "thptMin": 19.02}, {"p": 58, "vactMax": 490, "vactMin": 489, "thptMax": 19.0, "thptMin": 18.95}, {"p": 59, "vactMax": 488, "vactMin": 487, "thptMax": 18.92, "thptMin": 18.85}, {"p": 60, "vactMax": 486, "vactMin": 484, "thptMax": 18.83, "thptMin": 18.77}, {"p": 61, "vactMax": 483, "vactMin": 482, "thptMax": 18.75, "thptMin": 18.7}, {"p": 62, "vactMax": 481, "vactMin": 479, "thptMax": 18.67, "thptMin": 18.6}, {"p": 63, "vactMax": 478, "vactMin": 477, "thptMax": 18.55, "thptMin": 18.5}, {"p": 64, "vactMax": 476, "vactMin": 474, "thptMax": 18.45, "thptMin": 18.4}, {"p": 65, "vactMax": 473, "vactMin": 471, "thptMax": 18.35, "thptMin": 18.3}, {"p": 66, "vactMax": 470, "vactMin": 469, "thptMax": 18.27, "thptMin": 18.25}, {"p": 67, "vactMax": 468, "vactMin": 467, "thptMax": 18.22, "thptMin": 18.15}, {"p": 68, "vactMax": 466, "vactMin": 464, "thptMax": 18.1, "thptMin": 18.05}, {"p": 69, "vactMax": 463, "vactMin": 462, "thptMax": 18.0, "thptMin": 18.0}, {"p": 70, "vactMax": 461, "vactMin": 459, "thptMax": 17.95, "thptMin": 17.85}, {"p": 71, "vactMax": 458, "vactMin": 456, "thptMax": 17.8, "thptMin": 17.8}, {"p": 72, "vactMax": 455, "vactMin": 454, "thptMax": 17.75, "thptMin": 17.7}, {"p": 73, "vactMax": 453, "vactMin": 452, "thptMax": 17.65, "thptMin": 17.6}, {"p": 74, "vactMax": 451, "vactMin": 448, "thptMax": 17.55, "thptMin": 17.5}, {"p": 75, "vactMax": 447, "vactMin": 446, "thptMax": 17.45, "thptMin": 17.4}, {"p": 76, "vactMax": 445, "vactMin": 442, "thptMax": 17.35, "thptMin": 17.3}, {"p": 77, "vactMax": 441, "vactMin": 439, "thptMax": 17.25, "thptMin": 17.2}, {"p": 78, "vactMax": 438, "vactMin": 436, "thptMax": 17.1, "thptMin": 17.08}, {"p": 79, "vactMax": 435, "vactMin": 433, "thptMax": 17.05, "thptMin": 16.95}, {"p": 80, "vactMax": 432, "vactMin": 429, "thptMax": 16.85, "thptMin": 16.83}, {"p": 81, "vactMax": 428, "vactMin": 426, "thptMax": 16.8, "thptMin": 16.75}, {"p": 82, "vactMax": 425, "vactMin": 422, "thptMax": 16.7, "thptMin": 16.6}, {"p": 83, "vactMax": 421, "vactMin": 419, "thptMax": 16.58, "thptMin": 16.5}, {"p": 84, "vactMax": 418, "vactMin": 415, "thptMax": 16.45, "thptMin": 16.35}, {"p": 85, "vactMax": 414, "vactMin": 412, "thptMax": 16.3, "thptMin": 16.25}, {"p": 86, "vactMax": 411, "vactMin": 409, "thptMax": 16.2, "thptMin": 16.1}, {"p": 87, "vactMax": 408, "vactMin": 405, "thptMax": 16.05, "thptMin": 15.9}, {"p": 88, "vactMax": 404, "vactMin": 401, "thptMax": 15.85, "thptMin": 15.75}, {"p": 89, "vactMax": 400, "vactMin": 397, "thptMax": 15.7, "thptMin": 15.6}, {"p": 90, "vactMax": 396, "vactMin": 392, "thptMax": 15.55, "thptMin": 15.4}, {"p": 91, "vactMax": 391, "vactMin": 388, "thptMax": 15.35, "thptMin": 15.2}, {"p": 92, "vactMax": 387, "vactMin": 382, "thptMax": 15.15, "thptMin": 15.0}, {"p": 93, "vactMax": 381, "vactMin": 376, "thptMax": 14.95, "thptMin": 14.75}, {"p": 94, "vactMax": 375, "vactMin": 369, "thptMax": 14.7, "thptMin": 14.5}, {"p": 95, "vactMax": 368, "vactMin": 362, "thptMax": 14.45, "thptMin": 14.2}, {"p": 96, "vactMax": 361, "vactMin": 354, "thptMax": 14.15, "thptMin": 13.85}, {"p": 97, "vactMax": 353, "vactMin": 343, "thptMax": 13.8, "thptMin": 13.5}, {"p": 98, "vactMax": 342, "vactMin": 328, "thptMax": 13.45, "thptMin": 13.05}, {"p": 99, "vactMax": 327, "vactMin": 307, "thptMax": 13.0, "thptMin": 12.2}, {"p": 100, "vactMax": 306, "vactMin": 192, "thptMax": 12.15, "thptMin": 7.55}]}, "D01": {"code": "D01", "name": "Ngữ văn, Toán, Tiếng Anh", "rows": [{"p": 1, "vactMax": 1124, "vactMin": 1014, "thptMax": 28.5, "thptMin": 25.5}, {"p": 2, "vactMax": 1013, "vactMin": 990, "thptMax": 25.25, "thptMin": 25.0}, {"p": 3, "vactMax": 989, "vactMin": 973, "thptMax": 24.92, "thptMin": 24.58}, {"p": 4, "vactMax": 972, "vactMin": 960, "thptMax": 24.5, "thptMin": 24.25}, {"p": 5, "vactMax": 959, "vactMin": 948, "thptMax": 24.1, "thptMin": 24.0}, {"p": 6, "vactMax": 947, "vactMin": 938, "thptMax": 23.91, "thptMin": 23.75}, {"p": 7, "vactMax": 937, "vactMin": 929, "thptMax": 23.67, "thptMin": 23.58}, {"p": 8, "vactMax": 928, "vactMin": 920, "thptMax": 23.5, "thptMin": 23.33}, {"p": 9, "vactMax": 919, "vactMin": 912, "thptMax": 23.25, "thptMin": 23.25}, {"p": 10, "vactMax": 911, "vactMin": 905, "thptMax": 23.17, "thptMin": 23.1}, {"p": 11, "vactMax": 904, "vactMin": 898, "thptMax": 23.0, "thptMin": 22.85}, {"p": 12, "vactMax": 897, "vactMin": 891, "thptMax": 22.75, "thptMin": 22.75}, {"p": 13, "vactMax": 890, "vactMin": 885, "thptMax": 22.67, "thptMin": 22.58}, {"p": 14, "vactMax": 884, "vactMin": 879, "thptMax": 22.5, "thptMin": 22.5}, {"p": 15, "vactMax": 878, "vactMin": 873, "thptMax": 22.42, "thptMin": 22.33}, {"p": 16, "vactMax": 872, "vactMin": 867, "thptMax": 22.25, "thptMin": 22.25}, {"p": 17, "vactMax": 866, "vactMin": 862, "thptMax": 22.17, "thptMin": 22.08}, {"p": 18, "vactMax": 861, "vactMin": 857, "thptMax": 22.0, "thptMin": 22.0}, {"p": 19, "vactMax": 856, "vactMin": 851, "thptMax": 21.92, "thptMin": 21.83}, {"p": 20, "vactMax": 850, "vactMin": 846, "thptMax": 21.75, "thptMin": 21.75}, {"p": 21, "vactMax": 845, "vactMin": 841, "thptMax": 21.67, "thptMin": 21.67}, {"p": 22, "vactMax": 840, "vactMin": 836, "thptMax": 21.66, "thptMin": 21.58}, {"p": 23, "vactMax": 835, "vactMin": 831, "thptMax": 21.5, "thptMin": 21.5}, {"p": 24, "vactMax": 830, "vactMin": 827, "thptMax": 21.42, "thptMin": 21.33}, {"p": 25, "vactMax": 826, "vactMin": 822, "thptMax": 21.25, "thptMin": 21.25}, {"p": 26, "vactMax": 821, "vactMin": 817, "thptMax": 21.17, "thptMin": 21.17}, {"p": 27, "vactMax": 816, "vactMin": 813, "thptMax": 21.16, "thptMin": 21.08}, {"p": 28, "vactMax": 812, "vactMin": 808, "thptMax": 21.0, "thptMin": 21.0}, {"p": 29, "vactMax": 807, "vactMin": 804, "thptMax": 20.95, "thptMin": 20.83}, {"p": 30, "vactMax": 803, "vactMin": 799, "thptMax": 20.75, "thptMin": 20.75}, {"p": 31, "vactMax": 798, "vactMin": 795, "thptMax": 20.67, "thptMin": 20.67}, {"p": 32, "vactMax": 794, "vactMin": 791, "thptMax": 20.6, "thptMin": 20.58}, {"p": 33, "vactMax": 790, "vactMin": 787, "thptMax": 20.5, "thptMin": 20.5}, {"p": 34, "vactMax": 786, "vactMin": 782, "thptMax": 20.42, "thptMin": 20.42}, {"p": 35, "vactMax": 781, "vactMin": 778, "thptMax": 20.35, "thptMin": 20.33}, {"p": 36, "vactMax": 777, "vactMin": 774, "thptMax": 20.25, "thptMin": 20.25}, {"p": 37, "vactMax": 773, "vactMin": 770, "thptMax": 20.17, "thptMin": 20.17}, {"p": 38, "vactMax": 769, "vactMin": 766, "thptMax": 20.16, "thptMin": 20.08}, {"p": 39, "vactMax": 765, "vactMin": 762, "thptMax": 20.0, "thptMin": 20.0}, {"p": 40, "vactMax": 761, "vactMin": 758, "thptMax": 19.95, "thptMin": 19.95}, {"p": 41, "vactMax": 757, "vactMin": 754, "thptMax": 19.92, "thptMin": 19.83}, {"p": 42, "vactMax": 753, "vactMin": 750, "thptMax": 19.75, "thptMin": 19.75}, {"p": 43, "vactMax": 749, "vactMin": 746, "thptMax": 19.67, "thptMin": 19.67}, {"p": 44, "vactMax": 745, "vactMin": 742, "thptMax": 19.66, "thptMin": 19.58}, {"p": 45, "vactMax": 741, "vactMin": 738, "thptMax": 19.5, "thptMin": 19.5}, {"p": 46, "vactMax": 737, "vactMin": 734, "thptMax": 19.45, "thptMin": 19.45}, {"p": 47, "vactMax": 733, "vactMin": 730, "thptMax": 19.43, "thptMin": 19.33}, {"p": 48, "vactMax": 729, "vactMin": 726, "thptMax": 19.25, "thptMin": 19.25}, {"p": 49, "vactMax": 725, "vactMin": 723, "thptMax": 19.17, "thptMin": 19.17}, {"p": 50, "vactMax": 722, "vactMin": 719, "thptMax": 19.16, "thptMin": 19.01}, {"p": 51, "vactMax": 718, "vactMin": 715, "thptMax": 19.0, "thptMin": 19.0}, {"p": 52, "vactMax": 714, "vactMin": 711, "thptMax": 18.95, "thptMin": 18.95}, {"p": 53, "vactMax": 710, "vactMin": 707, "thptMax": 18.92, "thptMin": 18.83}, {"p": 54, "vactMax": 706, "vactMin": 703, "thptMax": 18.75, "thptMin": 18.75}, {"p": 55, "vactMax": 702, "vactMin": 699, "thptMax": 18.67, "thptMin": 18.67}, {"p": 56, "vactMax": 698, "vactMin": 695, "thptMax": 18.66, "thptMin": 18.58}, {"p": 57, "vactMax": 694, "vactMin": 691, "thptMax": 18.5, "thptMin": 18.5}, {"p": 58, "vactMax": 690, "vactMin": 687, "thptMax": 18.42, "thptMin": 18.42}, {"p": 59, "vactMax": 686, "vactMin": 684, "thptMax": 18.41, "thptMin": 18.33}, {"p": 60, "vactMax": 683, "vactMin": 680, "thptMax": 18.25, "thptMin": 18.25}, {"p": 61, "vactMax": 679, "vactMin": 676, "thptMax": 18.2, "thptMin": 18.2}, {"p": 62, "vactMax": 675, "vactMin": 672, "thptMax": 18.17, "thptMin": 18.17}, {"p": 63, "vactMax": 671, "vactMin": 668, "thptMax": 18.1, "thptMin": 18.02}, {"p": 64, "vactMax": 667, "vactMin": 664, "thptMax": 18.0, "thptMin": 18.0}, {"p": 65, "vactMax": 663, "vactMin": 659, "thptMax": 17.95, "thptMin": 17.92}, {"p": 66, "vactMax": 658, "vactMin": 655, "thptMax": 17.85, "thptMin": 17.83}, {"p": 67, "vactMax": 654, "vactMin": 651, "thptMax": 17.75, "thptMin": 17.75}, {"p": 68, "vactMax": 650, "vactMin": 647, "thptMax": 17.7, "thptMin": 17.58}, {"p": 69, "vactMax": 646, "vactMin": 643, "thptMax": 17.5, "thptMin": 17.5}, {"p": 70, "vactMax": 642, "vactMin": 638, "thptMax": 17.45, "thptMin": 17.45}, {"p": 71, "vactMax": 637, "vactMin": 634, "thptMax": 17.43, "thptMin": 17.33}, {"p": 72, "vactMax": 633, "vactMin": 629, "thptMax": 17.25, "thptMin": 17.25}, {"p": 73, "vactMax": 628, "vactMin": 625, "thptMax": 17.2, "thptMin": 17.2}, {"p": 74, "vactMax": 624, "vactMin": 620, "thptMax": 17.17, "thptMin": 17.08}, {"p": 75, "vactMax": 619, "vactMin": 616, "thptMax": 17.0, "thptMin": 17.0}, {"p": 76, "vactMax": 615, "vactMin": 611, "thptMax": 16.95, "thptMin": 16.95}, {"p": 77, "vactMax": 610, "vactMin": 606, "thptMax": 16.92, "thptMin": 16.77}, {"p": 78, "vactMax": 605, "vactMin": 601, "thptMax": 16.75, "thptMin": 16.75}, {"p": 79, "vactMax": 600, "vactMin": 596, "thptMax": 16.7, "thptMin": 16.55}, {"p": 80, "vactMax": 595, "vactMin": 591, "thptMax": 16.5, "thptMin": 16.5}, {"p": 81, "vactMax": 590, "vactMin": 586, "thptMax": 16.45, "thptMin": 16.42}, {"p": 82, "vactMax": 585, "vactMin": 580, "thptMax": 16.35, "thptMin": 16.33}, {"p": 83, "vactMax": 579, "vactMin": 575, "thptMax": 16.25, "thptMin": 16.25}, {"p": 84, "vactMax": 574, "vactMin": 569, "thptMax": 16.2, "thptMin": 16.08}, {"p": 85, "vactMax": 568, "vactMin": 563, "thptMax": 16.0, "thptMin": 16.0}, {"p": 86, "vactMax": 562, "vactMin": 557, "thptMax": 15.95, "thptMin": 15.83}, {"p": 87, "vactMax": 556, "vactMin": 551, "thptMax": 15.75, "thptMin": 15.75}, {"p": 88, "vactMax": 550, "vactMin": 544, "thptMax": 15.7, "thptMin": 15.58}, {"p": 89, "vactMax": 543, "vactMin": 537, "thptMax": 15.5, "thptMin": 15.42}, {"p": 90, "vactMax": 536, "vactMin": 530, "thptMax": 15.35, "thptMin": 15.25}, {"p": 91, "vactMax": 529, "vactMin": 522, "thptMax": 15.2, "thptMin": 15.08}, {"p": 92, "vactMax": 521, "vactMin": 513, "thptMax": 15.0, "thptMin": 15.0}, {"p": 93, "vactMax": 512, "vactMin": 504, "thptMax": 14.95, "thptMin": 14.75}, {"p": 94, "vactMax": 503, "vactMin": 494, "thptMax": 14.7, "thptMin": 14.52}, {"p": 95, "vactMax": 493, "vactMin": 483, "thptMax": 14.5, "thptMin": 14.33}, {"p": 96, "vactMax": 482, "vactMin": 469, "thptMax": 14.25, "thptMin": 14.08}, {"p": 97, "vactMax": 468, "vactMin": 454, "thptMax": 14.0, "thptMin": 13.75}, {"p": 98, "vactMax": 453, "vactMin": 434, "thptMax": 13.7, "thptMin": 13.33}, {"p": 99, "vactMax": 433, "vactMin": 403, "thptMax": 13.25, "thptMin": 12.67}, {"p": 100, "vactMax": 402, "vactMin": 27, "thptMax": 12.6, "thptMin": 6.7}]}};

  const UNIVERSITIES_2026 = [
  {
    "id": 1,
    "stt": 1,
    "name": "Trường Đại học Bách khoa",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM HCMUT BK Bach Khoa"
  },
  {
    "id": 2,
    "stt": 2,
    "name": "Trường Đại học Khoa học Tự nhiên",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM HCMUS KHTN Tu Nhien"
  },
  {
    "id": 3,
    "stt": 3,
    "name": "Trường Đại học Khoa học Xã hội và Nhân văn",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM HCMUSSH XHNV Nhan Van"
  },
  {
    "id": 4,
    "stt": 4,
    "name": "Trường Đại học Kinh tế - Luật",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM UEL Kinh Te Luat"
  },
  {
    "id": 5,
    "stt": 5,
    "name": "Trường Đại học Công nghệ Thông tin",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM UIT CNTT"
  },
  {
    "id": 6,
    "stt": 6,
    "name": "Trường Đại học Quốc tế",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM HCMIU IU Quoc Te"
  },
  {
    "id": 7,
    "stt": 7,
    "name": "Trường Đại học An Giang",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM AGU An Giang"
  },
  {
    "id": 8,
    "stt": 8,
    "name": "Trường Đại học Khoa học Sức khỏe",
    "group": "dhqg",
    "keywords": "DHQG-HCM DHQGHCM VNUHCM UHS Y Duoc DHQG"
  },
  {
    "id": 9,
    "stt": 1,
    "name": "Đại học Đà Nẵng – Trường Đại học Bách khoa",
    "group": "uni",
    "keywords": "HCMUT BK Bach Khoa UD DH Da Nang"
  },
  {
    "id": 10,
    "stt": 2,
    "name": "Đại học Đà Nẵng – Trường Đại học Công nghệ Thông tin và Truyền Thông Việt Hàn",
    "group": "uni",
    "keywords": "UIT CNTT UD DH Da Nang VKU Viet Han"
  },
  {
    "id": 11,
    "stt": 3,
    "name": "Đại học Đà Nẵng – Trường Đại học Kinh tế",
    "group": "uni",
    "keywords": "UD DH Da Nang"
  },
  {
    "id": 12,
    "stt": 4,
    "name": "Đại học Đà Nẵng – Trường Đại học Ngoại ngữ",
    "group": "uni",
    "keywords": "UD DH Da Nang"
  },
  {
    "id": 13,
    "stt": 5,
    "name": "Đại học Đà Nẵng – Trường Đại học Sư phạm",
    "group": "uni",
    "keywords": "UD DH Da Nang"
  },
  {
    "id": 14,
    "stt": 6,
    "name": "Đại học Đà Nẵng – Trường Đại học Sư phạm Kỹ thuật",
    "group": "uni",
    "keywords": "UD DH Da Nang"
  },
  {
    "id": 15,
    "stt": 7,
    "name": "Đại học Đà Nẵng – Viện Nghiên cứu và Đào tạo Việt – Anh",
    "group": "uni",
    "keywords": "UD DH Da Nang VNUK Viet Anh"
  },
  {
    "id": 16,
    "stt": 8,
    "name": "Đại học Huế – Khoa Kỹ thuật và Công nghệ",
    "group": "uni",
    "keywords": "HUE DH Hue"
  },
  {
    "id": 17,
    "stt": 9,
    "name": "Đại học Huế – Khoa Quốc Tế",
    "group": "uni",
    "keywords": "HUE DH Hue"
  },
  {
    "id": 18,
    "stt": 10,
    "name": "Đại học Huế – Trường Du lịch",
    "group": "uni",
    "keywords": "HUE DH Hue"
  },
  {
    "id": 19,
    "stt": 11,
    "name": "Đại học Huế – Trường Đại học Khoa học",
    "group": "uni",
    "keywords": "HUE DH Hue"
  },
  {
    "id": 20,
    "stt": 12,
    "name": "Đại học Huế – Trường Đại học Kinh tế",
    "group": "uni",
    "keywords": "HUE DH Hue"
  },
  {
    "id": 21,
    "stt": 13,
    "name": "Đại học Huế – Trường Đại học Ngoại ngữ",
    "group": "uni",
    "keywords": "HUE DH Hue"
  },
  {
    "id": 22,
    "stt": 14,
    "name": "Đại học Huế – Trường Đại học Nông Lâm",
    "group": "uni",
    "keywords": "HUE DH Hue NLU Nong Lam"
  },
  {
    "id": 23,
    "stt": 15,
    "name": "Đại học Kinh tế Quốc dân",
    "group": "uni",
    "keywords": "NEU KTQD"
  },
  {
    "id": 24,
    "stt": 16,
    "name": "Đại học Kinh tế TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "UEH Kinh Te TPHCM"
  },
  {
    "id": 25,
    "stt": 17,
    "name": "Đại học Quốc gia Hà Nội – Trường Quản trị và Kinh doanh",
    "group": "uni",
    "keywords": "VNU HSB DHQG Ha Noi"
  },
  {
    "id": 26,
    "stt": 18,
    "name": "Đại học Trà Vinh",
    "group": "uni",
    "keywords": "TVU Tra Vinh"
  },
  {
    "id": 27,
    "stt": 19,
    "name": "Học Viện Công nghệ Bưu chính Viễn thông",
    "group": "uni",
    "keywords": "PTIT BCVT"
  },
  {
    "id": 28,
    "stt": 20,
    "name": "Học Viện Hàng không Việt Nam",
    "group": "uni",
    "keywords": "VAA Hang Khong"
  },
  {
    "id": 29,
    "stt": 21,
    "name": "Học viện Hậu cần",
    "group": "uni",
    "keywords": "HVHC Hau Can Quan Doi"
  },
  {
    "id": 30,
    "stt": 22,
    "name": "Học viện Quân y",
    "group": "uni",
    "keywords": "VMMU HVQY Quan Y"
  },
  {
    "id": 31,
    "stt": 23,
    "name": "Trường Đại học Bạc Liêu",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 32,
    "stt": 24,
    "name": "Trường Đại học Bà Rịa – Vũng Tàu",
    "group": "uni",
    "keywords": "BVU Vung Tau"
  },
  {
    "id": 33,
    "stt": 25,
    "name": "Trường Đại học Bình Dương",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 34,
    "stt": 26,
    "name": "Trường Đại học Công nghệ Đồng Nai",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 35,
    "stt": 27,
    "name": "Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "HCMUTE UTE SPKT Su Pham Ky Thuat"
  },
  {
    "id": 36,
    "stt": 28,
    "name": "Trường Đại học Công nghệ Miền Đông",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 37,
    "stt": 29,
    "name": "Trường Đại học Công nghệ Sài Gòn",
    "group": "uni",
    "keywords": "STU Sai Gon SGU"
  },
  {
    "id": 38,
    "stt": 30,
    "name": "Trường Đại học Công nghệ TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "HUTECH"
  },
  {
    "id": 39,
    "stt": 31,
    "name": "Trường Đại học Công nghiệp TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "IUH Cong Nghiep"
  },
  {
    "id": 40,
    "stt": 32,
    "name": "Trường Đại học Công Thương TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "HUIT HUFI Cong Thuong"
  },
  {
    "id": 41,
    "stt": 33,
    "name": "Trường Đại học Dầu khí Việt Nam",
    "group": "uni",
    "keywords": "PVU Dau Khi"
  },
  {
    "id": 42,
    "stt": 34,
    "name": "Trường Đại học Duy Tân",
    "group": "uni",
    "keywords": "DTU Duy Tan"
  },
  {
    "id": 43,
    "stt": 35,
    "name": "Trường Đại học Đà Lạt",
    "group": "uni",
    "keywords": "DLU Da Lat"
  },
  {
    "id": 44,
    "stt": 36,
    "name": "Trường Đại học Đông Á",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 45,
    "stt": 37,
    "name": "Trường Đại học Đồng Tháp",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 46,
    "stt": 38,
    "name": "Trường Đại học Gia Định",
    "group": "uni",
    "keywords": "GDU Gia Dinh"
  },
  {
    "id": 47,
    "stt": 39,
    "name": "Trường Đại học Giao thông vận tải – Phân hiệu tại TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "UTC2 GTVT"
  },
  {
    "id": 48,
    "stt": 40,
    "name": "Trường Đại học Hà Tĩnh",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 49,
    "stt": 41,
    "name": "Trường Đại học Hoa Sen",
    "group": "uni",
    "keywords": "HSU Hoa Sen"
  },
  {
    "id": 50,
    "stt": 42,
    "name": "Trường Đại học Hồng Đức",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 51,
    "stt": 43,
    "name": "Trường Đại học Hùng Vương TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 52,
    "stt": 44,
    "name": "Trường Đại học Kiên Giang",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 53,
    "stt": 45,
    "name": "Trường Đại học Kiến trúc TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "UAH Kien Truc"
  },
  {
    "id": 54,
    "stt": 46,
    "name": "Trường Đại học Kinh tế Công nghiệp Long An",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 55,
    "stt": 47,
    "name": "Trường Đại học Kinh tế- Kỹ thuật Bình Dương",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 56,
    "stt": 48,
    "name": "Trường Đại học Kinh tế- Tài chính TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "UEF"
  },
  {
    "id": 57,
    "stt": 49,
    "name": "Trường Đại học Khánh Hoà",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 58,
    "stt": 50,
    "name": "Trường Đại học Kỹ thuật - Công nghệ Cần Thơ",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 59,
    "stt": 51,
    "name": "Trường Đại học Lạc Hồng",
    "group": "uni",
    "keywords": "LHU Lac Hong"
  },
  {
    "id": 60,
    "stt": 52,
    "name": "Trường Đại học Lâm nghiệp – Phân hiệu tại tỉnh Đồng Nai",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 61,
    "stt": 53,
    "name": "Trường Đại học Mở TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "OU HCMCOU Dai Hoc Mo"
  },
  {
    "id": 62,
    "stt": 54,
    "name": "Trường Đại học Nam Cần Thơ",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 63,
    "stt": 55,
    "name": "Trường Đại học Ngoại ngữ Tin học TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "HUFLIT"
  },
  {
    "id": 64,
    "stt": 56,
    "name": "Trường Đại học Ngoại thương",
    "group": "uni",
    "keywords": "FTU Ngoai Thuong"
  },
  {
    "id": 65,
    "stt": 57,
    "name": "Trường Đại học Nguyễn Tất Thành",
    "group": "uni",
    "keywords": "NTTU Nguyen Tat Thanh"
  },
  {
    "id": 66,
    "stt": 58,
    "name": "Trường Đại học Nha Trang",
    "group": "uni",
    "keywords": "NTU Nha Trang"
  },
  {
    "id": 67,
    "stt": 59,
    "name": "Trường ĐH Ngô Quyền (Trường Sĩ quan Công binh)",
    "group": "uni",
    "keywords": "Sĩ quan Công binh Quan Doi"
  },
  {
    "id": 68,
    "stt": 60,
    "name": "Trường Đại học Nông Lâm TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "NLU Nong Lam"
  },
  {
    "id": 69,
    "stt": 61,
    "name": "Trường ĐH Nông Lâm TP. Hồ Chí Minh – Phân hiệu tại Gia Lai",
    "group": "uni",
    "keywords": "NLU Nong Lam"
  },
  {
    "id": 70,
    "stt": 62,
    "name": "Trường ĐH Nông Lâm TP. Hồ Chí Minh – Phân hiệu tại Ninh Thuận",
    "group": "uni",
    "keywords": "NLU Nong Lam"
  },
  {
    "id": 71,
    "stt": 63,
    "name": "Trường Đại học Phạm Văn Đồng",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 72,
    "stt": 64,
    "name": "Trường Đại học Phan Châu Trinh",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 73,
    "stt": 65,
    "name": "Trường Đại học Phan Thiết",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 74,
    "stt": 66,
    "name": "Trường Đại học Phú Yên",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 75,
    "stt": 67,
    "name": "Trường Đại học Quang Trung",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 76,
    "stt": 68,
    "name": "Trường Đại học Quảng Nam",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 77,
    "stt": 69,
    "name": "Trường Đại học Quản lý và Công nghệ TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "HUTECH UMT"
  },
  {
    "id": 78,
    "stt": 70,
    "name": "Trường Đại học Quốc tế Hồng Bàng",
    "group": "uni",
    "keywords": "HCMIU IU Quoc Te HIU Hong Bang"
  },
  {
    "id": 79,
    "stt": 71,
    "name": "Trường Đại học Quốc tế Miền Đông",
    "group": "uni",
    "keywords": "HCMIU IU Quoc Te EIU Mien Dong"
  },
  {
    "id": 80,
    "stt": 72,
    "name": "Trường Đại học Quy Nhơn",
    "group": "uni",
    "keywords": "QNU Quy Nhon"
  },
  {
    "id": 81,
    "stt": 73,
    "name": "Trường Đại học Sài Gòn",
    "group": "uni",
    "keywords": "SGU Sai Gon"
  },
  {
    "id": 82,
    "stt": 74,
    "name": "Trường Đại học Sư phạm Hà Nội 2",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 83,
    "stt": 75,
    "name": "Trường Đại học Sư phạm Kỹ thuật Vĩnh Long",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 84,
    "stt": 76,
    "name": "Trường Đại học Tài chính- Marketing",
    "group": "uni",
    "keywords": "UFM Tai Chinh Marketing"
  },
  {
    "id": 85,
    "stt": 77,
    "name": "Trường Đại học Tài nguyên và Môi trường TP. Hồ Chí Minh",
    "group": "uni",
    "keywords": "HCMUNRE TNMT"
  },
  {
    "id": 86,
    "stt": 78,
    "name": "Trường Đại học Tân Tạo",
    "group": "uni",
    "keywords": "TTU Tan Tao"
  },
  {
    "id": 87,
    "stt": 79,
    "name": "Trường Đại học Tây Đô",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 88,
    "stt": 80,
    "name": "Trường Đại học Tây Nguyên",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 89,
    "stt": 81,
    "name": "Trường Đại học Thái Bình Dương",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 90,
    "stt": 82,
    "name": "Trường Đại học Thông tin liên lạc (Trường Sĩ quan Thông tin)",
    "group": "uni",
    "keywords": "TTLL Si quan Thong Tin Quan Doi"
  },
  {
    "id": 91,
    "stt": 83,
    "name": "Trường Đại học Thủ Dầu Một",
    "group": "uni",
    "keywords": "TDMU Thu Dau Mot"
  },
  {
    "id": 92,
    "stt": 84,
    "name": "Trường Đại học Tiền Giang",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 93,
    "stt": 85,
    "name": "Trường Đại học Tôn Đức Thắng",
    "group": "uni",
    "keywords": "TDTU Ton Duc Thang"
  },
  {
    "id": 94,
    "stt": 86,
    "name": "Trường Đại học Tư thục Quốc tế Sài Gòn",
    "group": "uni",
    "keywords": "SGU Sai Gon SIU"
  },
  {
    "id": 95,
    "stt": 87,
    "name": "Trường Đại học Văn Hiến",
    "group": "uni",
    "keywords": "VHU Van Hien"
  },
  {
    "id": 96,
    "stt": 88,
    "name": "Trường Đại học Văn hóa, Thể thao và Du lịch Thanh Hóa",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 97,
    "stt": 89,
    "name": "Trường Đại học Văn Lang",
    "group": "uni",
    "keywords": "VLU Van Lang"
  },
  {
    "id": 98,
    "stt": 90,
    "name": "Trường Đại học Xây dựng Miền Tây",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 99,
    "stt": 91,
    "name": "Trường Đại học Xây dựng Miền Trung",
    "group": "uni",
    "keywords": ""
  },
  {
    "id": 100,
    "stt": 92,
    "name": "Trường Đại học Y Dược Buôn Ma Thuột",
    "group": "uni",
    "keywords": "BMU Y Duoc"
  },
  {
    "id": 101,
    "stt": 93,
    "name": "Trường Đại học Yersin Đà Lạt",
    "group": "uni",
    "keywords": "DLU Da Lat"
  },
  {
    "id": 102,
    "stt": 94,
    "name": "Trường Đại học FPT",
    "group": "uni",
    "keywords": "FPTU FPT"
  },
  {
    "id": 103,
    "stt": 1,
    "name": "Trường Cao đẳng Bình Phước",
    "group": "college",
    "keywords": ""
  },
  {
    "id": 104,
    "stt": 2,
    "name": "Trường Cao đẳng Cộng đồng Cà Mau",
    "group": "college",
    "keywords": ""
  },
  {
    "id": 105,
    "stt": 3,
    "name": "Trường Cao đẳng Cộng đồng Đắk Nông",
    "group": "college",
    "keywords": ""
  },
  {
    "id": 106,
    "stt": 4,
    "name": "Trường Cao đẳng Kỹ thuật Cao Thắng",
    "group": "college",
    "keywords": "CKC Cao Thang"
  },
  {
    "id": 107,
    "stt": 5,
    "name": "Trường Cao đẳng Quốc tế TP. Hồ Chí Minh",
    "group": "college",
    "keywords": ""
  },
  {
    "id": 108,
    "stt": 6,
    "name": "Trường Cao đẳng Sài Gòn Gia Định",
    "group": "college",
    "keywords": "GDU Gia Dinh SGU Sai Gon"
  },
  {
    "id": 109,
    "stt": 7,
    "name": "Trường Cao đẳng Sư phạm Bà Rịa - Vũng Tàu",
    "group": "college",
    "keywords": ""
  },
  {
    "id": 110,
    "stt": 8,
    "name": "Trường Cao đẳng Sư phạm Tây Ninh",
    "group": "college",
    "keywords": ""
  },
  {
    "id": 111,
    "stt": 9,
    "name": "Trường Cao đẳng Viễn Đông",
    "group": "college",
    "keywords": "Vido Vien Dong"
  },
  {
    "id": 112,
    "stt": 10,
    "name": "Trường Cao đẳng Công nghệ thông tin Thành phố Hồ Chí Minh",
    "group": "college",
    "keywords": "UIT CNTT ITC"
  }
];

  /** Định dạng số thập phân theo chuẩn Việt Nam (VD: 26.25 -> "26,25") */
  function formatVnScore(num) {
    return Number(num).toFixed(2).replace(".", ",");
  }

  /**
   * Tra cứu bách phân vị toàn quốc từ điểm V-ACT (27 - 1200)
   */
  function lookupPercentile(rawScore) {
    const score = Number(rawScore);
    if (!Number.isFinite(score)) return null;

    const first = PERCENTILES_2026[0];
    const last = PERCENTILES_2026[PERCENTILES_2026.length - 1];

    if (score > first.max) {
      return {
        score,
        p: 1,
        beatPct: 99,
        status: "above_max",
        label: "Top 1% (vượt mốc cao nhất 2026)",
        row: first
      };
    }

    if (score < last.min) {
      return {
        score,
        p: 100,
        beatPct: 0,
        status: "below_min",
        label: "Top 100% (dưới mốc thấp nhất 2026)",
        row: last
      };
    }

    const rounded = Math.round(score);
    const row =
      PERCENTILES_2026.find((r) => rounded >= r.min && rounded <= r.max) ||
      PERCENTILES_2026.reduce((best, cur) => {
        const bestDist = Math.min(Math.abs(rounded - best.min), Math.abs(rounded - best.max));
        const curDist = Math.min(Math.abs(rounded - cur.min), Math.abs(rounded - cur.max));
        return curDist < bestDist ? cur : best;
      });

    const beatPct = Math.max(0, 100 - row.p);
    return {
      score: rounded,
      p: row.p,
      beatPct,
      status: "exact",
      label: `Top ${row.p}%`,
      row
    };
  }

  /**
   * Chiều 1: Quy đổi điểm V-ACT -> điểm TN THPT 2026 theo tổ hợp
   */
  function convertVactToThpt(rawScore, comboCode) {
    const combo = CONVERSION_2026[comboCode];
    const score = Number(rawScore);
    if (!combo || !Number.isFinite(score)) return null;

    const rows = combo.rows;
    const first = rows[0];
    const last = rows[rows.length - 1];

    if (score > first.vactMax) {
      return {
        comboCode,
        comboName: combo.name,
        vactScore: score,
        status: "above_max",
        p: 1,
        thptMin: first.thptMax,
        thptMax: 30,
        interpolated: first.thptMax,
        officialRangeText: `≥ ${formatVnScore(first.thptMax)}`,
        note: `Vượt mốc trần tổ hợp ${comboCode} năm 2026 (${first.vactMax} điểm V-ACT).`,
        row: first
      };
    }

    if (score < last.vactMin) {
      return {
        comboCode,
        comboName: combo.name,
        vactScore: score,
        status: "below_min",
        p: 100,
        thptMin: 0,
        thptMax: last.thptMin,
        interpolated: last.thptMin,
        officialRangeText: `≤ ${formatVnScore(last.thptMin)}`,
        note: `Thấp hơn mốc sàn tổ hợp ${comboCode} năm 2026 (${last.vactMin} điểm V-ACT).`,
        row: last
      };
    }

    const rounded = Math.round(score);
    const row =
      rows.find((r) => rounded >= r.vactMin && rounded <= r.vactMax) ||
      rows.reduce((best, cur) => {
        const bestDist = Math.min(Math.abs(rounded - best.vactMin), Math.abs(rounded - best.vactMax));
        const curDist = Math.min(Math.abs(rounded - cur.vactMin), Math.abs(rounded - cur.vactMax));
        return curDist < bestDist ? cur : best;
      });

    let interpolated = row.thptMin;
    if (row.vactMax > row.vactMin) {
      const ratio = (rounded - row.vactMin) / (row.vactMax - row.vactMin);
      interpolated = row.thptMin + ratio * (row.thptMax - row.thptMin);
    } else {
      interpolated = (row.thptMin + row.thptMax) / 2;
    }
    interpolated = Math.round(interpolated * 100) / 100;

    const officialRangeText =
      row.thptMin === row.thptMax
        ? formatVnScore(row.thptMin)
        : `${formatVnScore(row.thptMin)} – ${formatVnScore(row.thptMax)}`;

    return {
      comboCode,
      comboName: combo.name,
      vactScore: rounded,
      status: "exact",
      p: row.p,
      thptMin: row.thptMin,
      thptMax: row.thptMax,
      interpolated,
      officialRangeText,
      note: `Nhóm phân vị ${row.p}% của tổ hợp ${comboCode} (V-ACT ${row.vactMin} – ${row.vactMax}).`,
      row
    };
  }

  /**
   * Chiều 2: Quy đổi ngược điểm TN THPT -> điểm V-ACT mục tiêu cần đạt
   * Xử lý chặt cả trường hợp vượt trần, dưới sàn và rơi vào khe giữa 2 nhóm phân vị.
   */
  function convertThptToVact(rawThpt, comboCode) {
    const combo = CONVERSION_2026[comboCode];
    const thpt = Math.round(Number(rawThpt) * 100) / 100;
    if (!combo || !Number.isFinite(thpt)) return null;

    const rows = combo.rows;
    const first = rows[0];
    const last = rows[rows.length - 1];

    if (thpt > first.thptMax) {
      return {
        comboCode,
        comboName: combo.name,
        thptScore: thpt,
        status: "above_max",
        pMin: 1,
        pMax: 1,
        vactMin: first.vactMax,
        vactMax: 1200,
        interpolated: first.vactMax,
        officialRangeText: `≥ ${first.vactMax}`,
        note: `Vượt mức điểm THPT cao nhất trong bảng quy đổi ${comboCode} (${formatVnScore(first.thptMax)}).`
      };
    }

    if (thpt < last.thptMin) {
      return {
        comboCode,
        comboName: combo.name,
        thptScore: thpt,
        status: "below_min",
        pMin: 100,
        pMax: 100,
        vactMin: 27,
        vactMax: last.vactMin,
        interpolated: last.vactMin,
        officialRangeText: `≤ ${last.vactMin}`,
        note: `Thấp hơn mức điểm THPT thấp nhất trong bảng quy đổi ${comboCode} (${formatVnScore(last.thptMin)}).`
      };
    }

    // 1. Tìm tất cả các nhóm phân vị chứa trực tiếp thpt
    const matches = rows.filter((r) => thpt >= r.thptMin && thpt <= r.thptMax);
    if (matches.length > 0) {
      const topRow = matches[0];
      const botRow = matches[matches.length - 1];
      const vactMax = topRow.vactMax;
      const vactMin = botRow.vactMin;

      let interpolated = Math.round((vactMin + vactMax) / 2);
      if (topRow.thptMax > botRow.thptMin) {
        const ratio = (thpt - botRow.thptMin) / (topRow.thptMax - botRow.thptMin);
        interpolated = Math.round(vactMin + ratio * (vactMax - vactMin));
      }

      const pLabel = topRow.p === botRow.p ? `Top ${topRow.p}%` : `Top ${topRow.p}% – ${botRow.p}%`;
      return {
        comboCode,
        comboName: combo.name,
        thptScore: thpt,
        status: "exact",
        pMin: topRow.p,
        pMax: botRow.p,
        vactMin,
        vactMax,
        interpolated,
        officialRangeText: vactMin === vactMax ? `${vactMin}` : `${vactMin} – ${vactMax}`,
        note: `Thuộc nhóm phân vị ${pLabel} của tổ hợp ${comboCode} (THPT ${formatVnScore(botRow.thptMin)} – ${formatVnScore(topRow.thptMax)}).`
      };
    }

    // 2. Rơi vào khe giữa 2 nhóm phân vị liên tiếp (upper.thptMin > thpt > lower.thptMax)
    for (let i = 0; i < rows.length - 1; i += 1) {
      const upper = rows[i];
      const lower = rows[i + 1];
      if (thpt < upper.thptMin && thpt > lower.thptMax) {
        const ratio = (thpt - lower.thptMax) / (upper.thptMin - lower.thptMax);
        const vactMin = lower.vactMax;
        const vactMax = upper.vactMin;
        const interpolated = Math.round(vactMin + ratio * (vactMax - vactMin));
        return {
          comboCode,
          comboName: combo.name,
          thptScore: thpt,
          status: "in_gap",
          pMin: upper.p,
          pMax: lower.p,
          vactMin,
          vactMax,
          interpolated,
          officialRangeText: `${vactMin} – ${vactMax}`,
          note: `Nằm giữa nhóm phân vị ${upper.p}% (THPT ≥ ${formatVnScore(upper.thptMin)}) và ${lower.p}% (THPT ≤ ${formatVnScore(lower.thptMax)}).`
        };
      }
    }

    return null;
  }

  global.VACT_LOOKUP_DATA = {
    META,
    PERCENTILES_2026,
    CONVERSION_2026,
    UNIVERSITIES_2026,
    formatVnScore,
    lookupPercentile,
    convertVactToThpt,
    convertThptToVact
  };
})(window);
