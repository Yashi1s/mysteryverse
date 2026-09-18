// 5 Escape Rooms with 4 Levels × 10 Questions each = 200 Total Questions
// All questions have 4 options with one correct answer

export const escapeRooms = [
  {
    id: 1,
    name: 'Cipher Chamber',
    emoji: '🔐',
    color: '#c084d6',
    levels: [
      {
        num: 1,
        name: 'Fundamentals',
        questions: [
          {
            question: 'What is the result of 5 + 3?',
            options: ['8', '7', '9', '6'],
            correctIndex: 0,
          },
          {
            question: 'Which letter comes after M in the alphabet?',
            options: ['N', 'L', 'O', 'P'],
            correctIndex: 0,
          },
          {
            question: 'What is 10 × 2?',
            options: ['20', '12', '15', '25'],
            correctIndex: 0,
          },
          {
            question: 'If you have 4 apples and add 3 more, how many do you have?',
            options: ['7', '5', '6', '8'],
            correctIndex: 0,
          },
          {
            question: 'What is the capital of France?',
            options: ['Paris', 'Lyon', 'Marseille', 'Nice'],
            correctIndex: 0,
          },
          {
            question: 'How many sides does a triangle have?',
            options: ['3', '4', '5', '6'],
            correctIndex: 0,
          },
          {
            question: 'What color is the sky on a clear day?',
            options: ['Blue', 'Red', 'Green', 'Yellow'],
            correctIndex: 0,
          },
          {
            question: 'Is 10 greater than 5?',
            options: ['Yes', 'No', 'Maybe', 'Cannot say'],
            correctIndex: 0,
          },
          {
            question: 'What is 15 - 8?',
            options: ['7', '6', '8', '9'],
            correctIndex: 0,
          },
          {
            question: 'How many minutes are in an hour?',
            options: ['60', '30', '45', '90'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 2,
        name: 'Intermediate',
        questions: [
          {
            question: 'What is 12 × 5?',
            options: ['60', '50', '70', '55'],
            correctIndex: 0,
          },
          {
            question: 'What is the square root of 16?',
            options: ['4', '3', '5', '6'],
            correctIndex: 0,
          },
          {
            question: 'Which of these is a prime number?',
            options: ['7', '8', '9', '10'],
            correctIndex: 0,
          },
          {
            question: 'What is 100 ÷ 4?',
            options: ['25', '20', '30', '35'],
            correctIndex: 0,
          },
          {
            question: 'If x + 5 = 12, what is x?',
            options: ['7', '6', '8', '5'],
            correctIndex: 0,
          },
          {
            question: 'What is 20% of 100?',
            options: ['20', '10', '30', '50'],
            correctIndex: 0,
          },
          {
            question: 'How many degrees in a right angle?',
            options: ['90', '45', '180', '360'],
            correctIndex: 0,
          },
          {
            question: 'What is the perimeter of a square with side 5?',
            options: ['20', '15', '25', '30'],
            correctIndex: 0,
          },
          {
            question: 'What is 7 × 8?',
            options: ['56', '48', '64', '52'],
            correctIndex: 0,
          },
          {
            question: 'If a dozen = 12, what is half a dozen?',
            options: ['6', '12', '24', '3'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 3,
        name: 'Advanced',
        questions: [
          {
            question: 'What is 15² (15 squared)?',
            options: ['225', '200', '250', '210'],
            correctIndex: 0,
          },
          {
            question: 'What is the cube root of 27?',
            options: ['3', '4', '2', '5'],
            correctIndex: 0,
          },
          {
            question: 'If 2x + 3 = 11, what is x?',
            options: ['4', '3', '5', '6'],
            correctIndex: 0,
          },
          {
            question: 'What is 30% of 150?',
            options: ['45', '40', '50', '55'],
            correctIndex: 0,
          },
          {
            question: 'How many edges does a cube have?',
            options: ['12', '8', '6', '14'],
            correctIndex: 0,
          },
          {
            question: 'What is the sum of angles in a triangle?',
            options: ['180', '90', '360', '270'],
            correctIndex: 0,
          },
          {
            question: 'If y = 2x + 1 and x = 3, what is y?',
            options: ['7', '6', '8', '5'],
            correctIndex: 0,
          },
          {
            question: 'What is the circumference formula?',
            options: ['2πr', 'πr²', 'πd', '2πd'],
            correctIndex: 0,
          },
          {
            question: 'What is 45 × 3?',
            options: ['135', '125', '145', '115'],
            correctIndex: 0,
          },
          {
            question: 'What is the area of a circle with radius 3?',
            options: ['28.3', '18.8', '37.7', '9.4'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 4,
        name: 'Expert',
        questions: [
          {
            question: 'What is the solution to x² - 5x + 6 = 0?',
            options: ['2, 3', '1, 4', '3, 4', '1, 2'],
            correctIndex: 0,
          },
          {
            question: 'What is the derivative of 3x²?',
            options: ['6x', '3x', '6x²', '9x²'],
            correctIndex: 0,
          },
          {
            question: 'If log₁₀(x) = 2, what is x?',
            options: ['100', '10', '1000', '20'],
            correctIndex: 0,
          },
          {
            question: 'What is the probability of rolling a 6 on a fair die?',
            options: ['1/6', '1/2', '1/3', '1/4'],
            correctIndex: 0,
          },
          {
            question: 'What is the integral of 2x dx?',
            options: ['x²', '2x²', 'x² + C', '2x + C'],
            correctIndex: 2,
          },
          {
            question: 'How many permutations of 3 items from 5?',
            options: ['60', '30', '20', '10'],
            correctIndex: 0,
          },
          {
            question: 'What is sin(90°)?',
            options: ['1', '0', '-1', '0.5'],
            correctIndex: 0,
          },
          {
            question: 'If matrix A is 2×3 and B is 3×4, what is A×B?',
            options: ['2×4', '3×3', '4×2', 'Not possible'],
            correctIndex: 0,
          },
          {
            question: 'What is the limit of 1/x as x approaches infinity?',
            options: ['0', '1', 'Infinity', 'Undefined'],
            correctIndex: 0,
          },
          {
            question: 'What is e (Euler\'s number) approximately?',
            options: ['2.718', '3.14', '1.414', '1.732'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Algorithm Arena',
    emoji: '⚡',
    color: '#f87171',
    levels: [
      {
        num: 1,
        name: 'Fundamentals',
        questions: [
          {
            question: 'What is an algorithm?',
            options: ['Step-by-step procedure', 'A programming language', 'A data type', 'A variable'],
            correctIndex: 0,
          },
          {
            question: 'What does Big O notation measure?',
            options: ['Time complexity', 'Memory size', 'Code length', 'Variable names'],
            correctIndex: 0,
          },
          {
            question: 'What is the time complexity of binary search?',
            options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
            correctIndex: 0,
          },
          {
            question: 'What is a linear search time complexity?',
            options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
            correctIndex: 0,
          },
          {
            question: 'Which sorting algorithm is fastest on average?',
            options: ['Quick sort', 'Bubble sort', 'Selection sort', 'Insertion sort'],
            correctIndex: 0,
          },
          {
            question: 'What is a stack data structure?',
            options: ['LIFO - Last In First Out', 'FIFO - First In First Out', 'Random access', 'Circular'],
            correctIndex: 0,
          },
          {
            question: 'What is a queue data structure?',
            options: ['FIFO - First In First Out', 'LIFO - Last In First Out', 'Random access', 'Tree'],
            correctIndex: 0,
          },
          {
            question: 'What is a linked list?',
            options: ['Nodes connected by pointers', 'Array of arrays', 'Tree structure', 'Graph'],
            correctIndex: 0,
          },
          {
            question: 'What is recursion?',
            options: ['Function calling itself', 'Loop structure', 'Variable', 'Pointer'],
            correctIndex: 0,
          },
          {
            question: 'What is a hash table used for?',
            options: ['Fast lookup with key-value', 'Sorting data', 'Storing sequences', 'Tree traversal'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 2,
        name: 'Intermediate',
        questions: [
          {
            question: 'What is the time complexity of merge sort?',
            options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
            correctIndex: 0,
          },
          {
            question: 'What is a binary tree?',
            options: ['Tree with max 2 children per node', 'Tree with 2 nodes', 'Graph with 2 edges', 'Array with 2 elements'],
            correctIndex: 0,
          },
          {
            question: 'What is depth-first search (DFS)?',
            options: ['Explore as far as possible along each branch', 'Explore level by level', 'Random exploration', 'Shortest path'],
            correctIndex: 0,
          },
          {
            question: 'What is breadth-first search (BFS)?',
            options: ['Explore level by level', 'Explore depth first', 'Random search', 'Sorted search'],
            correctIndex: 0,
          },
          {
            question: 'What is dynamic programming?',
            options: ['Breaking problem into subproblems and storing results', 'Using loops', 'Recursion only', 'Sorting'],
            correctIndex: 0,
          },
          {
            question: 'What is Dijkstra\'s algorithm used for?',
            options: ['Shortest path in weighted graph', 'Sorting', 'Tree traversal', 'Searching'],
            correctIndex: 0,
          },
          {
            question: 'What is a hash collision?',
            options: ['Two keys map to same hash', 'Hash function error', 'Memory overflow', 'Stack overflow'],
            correctIndex: 0,
          },
          {
            question: 'What is time complexity of insertion in linked list?',
            options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
            correctIndex: 0,
          },
          {
            question: 'What is the Fibonacci sequence?',
            options: ['Each number is sum of two previous', 'Powers of 2', 'Prime numbers', 'Factorials'],
            correctIndex: 0,
          },
          {
            question: 'What is space complexity?',
            options: ['Memory used by algorithm', 'Execution time', 'CPU usage', 'Disk space'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 3,
        name: 'Advanced',
        questions: [
          {
            question: 'What is the Travelling Salesman Problem?',
            options: ['Finding shortest route visiting all cities', 'Sorting cities', 'Counting cities', 'Grouping cities'],
            correctIndex: 0,
          },
          {
            question: 'What is a greedy algorithm?',
            options: ['Makes locally optimal choice at each step', 'Uses brute force', 'Uses randomization', 'Uses recursion'],
            correctIndex: 0,
          },
          {
            question: 'What is backtracking?',
            options: ['Abandon current attempt when constraint violated', 'Going backwards', 'Reversing algorithm', 'Undo operation'],
            correctIndex: 0,
          },
          {
            question: 'What is a balanced binary search tree?',
            options: ['Height difference ≤ 1 between subtrees', 'All leaves same level', 'All nodes same value', 'Linear structure'],
            correctIndex: 0,
          },
          {
            question: 'What is graph coloring?',
            options: ['Assigning colors so adjacent nodes differ', 'Painting nodes', 'Edge coloring', 'Random coloring'],
            correctIndex: 0,
          },
          {
            question: 'What is Kruskal\'s algorithm for?',
            options: ['Finding minimum spanning tree', 'Shortest path', 'Sorting', 'Searching'],
            correctIndex: 0,
          },
          {
            question: 'What is topological sorting?',
            options: ['Linear ordering of vertices in DAG', 'Alphabetical sorting', 'Numerical sorting', 'Random ordering'],
            correctIndex: 0,
          },
          {
            question: 'What is memoization?',
            options: ['Storing results of expensive function calls', 'Memory allocation', 'Variable naming', 'Loop optimization'],
            correctIndex: 0,
          },
          {
            question: 'What is the Rabin-Karp algorithm for?',
            options: ['Pattern matching in strings', 'Sorting strings', 'Comparing strings', 'Encrypting strings'],
            correctIndex: 0,
          },
          {
            question: 'What is A* algorithm used for?',
            options: ['Pathfinding with heuristic', 'Sorting', 'Searching', 'Encryption'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 4,
        name: 'Expert',
        questions: [
          {
            question: 'What is the time complexity of Floyd-Warshall?',
            options: ['O(n³)', 'O(n²)', 'O(n log n)', 'O(n)'],
            correctIndex: 0,
          },
          {
            question: 'What is NP-completeness?',
            options: ['Problem verifiable in polynomial time', 'Non-polynomial problem', 'No solution problem', 'Parallel problem'],
            correctIndex: 0,
          },
          {
            question: 'What is Bloom filter used for?',
            options: ['Probabilistic membership test', 'Sorting', 'Encryption', 'Compression'],
            correctIndex: 0,
          },
          {
            question: 'What is the Knuth-Morris-Pratt algorithm for?',
            options: ['Pattern matching in linear time', 'Sorting', 'Searching arrays', 'Tree traversal'],
            correctIndex: 0,
          },
          {
            question: 'What is a suffix tree?',
            options: ['Tree of all suffixes of string', 'Tree of prefixes', 'Binary tree', 'Balanced tree'],
            correctIndex: 0,
          },
          {
            question: 'What is the maximum flow problem?',
            options: ['Finding max flow through network', 'Maximum file size', 'Network speed', 'Data transfer'],
            correctIndex: 0,
          },
          {
            question: 'What is Hamiltonian path?',
            options: ['Path visiting each vertex once', 'Path in tree', 'Cycle in graph', 'Edge path'],
            correctIndex: 0,
          },
          {
            question: 'What is segment tree used for?',
            options: ['Range queries and updates', 'Sorting', 'Searching', 'Encryption'],
            correctIndex: 0,
          },
          {
            question: 'What is the Aho-Corasick algorithm for?',
            options: ['Multiple pattern matching', 'Single pattern matching', 'Sorting', 'Searching'],
            correctIndex: 0,
          },
          {
            question: 'What is persistent data structure?',
            options: ['Maintains previous versions of structure', 'Storing data', 'Memory management', 'Disk storage'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Network Nexus',
    emoji: '🌐',
    color: '#4dd9ff',
    levels: [
      {
        num: 1,
        name: 'Fundamentals',
        questions: [
          {
            question: 'What is an IP address?',
            options: ['Unique identifier for device on network', 'Internet Protocol', 'Username', 'Password'],
            correctIndex: 0,
          },
          {
            question: 'What does HTTP stand for?',
            options: ['HyperText Transfer Protocol', 'High Transfer Tech Protocol', 'Home Text Transfer', 'Hyper Tech Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is a MAC address?',
            options: ['Physical address on local network', 'Device name', 'IP address', 'Port number'],
            correctIndex: 0,
          },
          {
            question: 'What is DNS?',
            options: ['Domain Name System - translates names to IPs', 'Data Network Security', 'Direct Network Service', 'Digital Name Server'],
            correctIndex: 0,
          },
          {
            question: 'What is TCP?',
            options: ['Transmission Control Protocol - reliable connection', 'Transfer Control Panel', 'Text Control Protocol', 'Tech Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is UDP?',
            options: ['User Datagram Protocol - fast, unreliable', 'Universal Data Protocol', 'User Direct Protocol', 'Unified Data Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is a port number?',
            options: ['Logical endpoint for network communication', 'Physical connection', 'IP address', 'Device location'],
            correctIndex: 0,
          },
          {
            question: 'What is a firewall?',
            options: ['Network security system controlling traffic', 'Physical barrier', 'Password system', 'Antivirus software'],
            correctIndex: 0,
          },
          {
            question: 'What is a router?',
            options: ['Device forwarding packets between networks', 'WiFi device', 'Cable', 'Switch'],
            correctIndex: 0,
          },
          {
            question: 'What is bandwidth?',
            options: ['Maximum data transfer rate', 'Network size', 'Number of users', 'Connection speed'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 2,
        name: 'Intermediate',
        questions: [
          {
            question: 'What is a subnet?',
            options: ['Logical subdivision of IP network', 'Sub-network cable', 'Small network', 'Network device'],
            correctIndex: 0,
          },
          {
            question: 'What is DHCP?',
            options: ['Automatically assigns IP addresses', 'Domain Host Control Protocol', 'Data Home Control', 'Device Host Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is NAT (Network Address Translation)?',
            options: ['Translates between private and public IPs', 'Network Analyzer Tool', 'Network Attachment', 'Network Activity Tracker'],
            correctIndex: 0,
          },
          {
            question: 'What is a proxy server?',
            options: ['Intermediate server between client and server', 'Backup server', 'Primary server', 'Secondary server'],
            correctIndex: 0,
          },
          {
            question: 'What is VPN?',
            options: ['Virtual Private Network for secure connection', 'Virtual Protocol Network', 'Very Private Network', 'Virtual Protocol Node'],
            correctIndex: 0,
          },
          {
            question: 'What is SSL/TLS?',
            options: ['Encryption protocols for secure communication', 'Server Transfer Language', 'Secure Transfer Layer', 'System Transfer Link'],
            correctIndex: 0,
          },
          {
            question: 'What is a gateway?',
            options: ['Device connecting different networks', 'Entrance point', 'Network device', 'Router'],
            correctIndex: 0,
          },
          {
            question: 'What is latency?',
            options: ['Delay in data transmission', 'Network speed', 'Bandwidth', 'Packet loss'],
            correctIndex: 0,
          },
          {
            question: 'What is packet loss?',
            options: ['Data packets failing to reach destination', 'Losing connections', 'Network disconnection', 'Speed reduction'],
            correctIndex: 0,
          },
          {
            question: 'What is QoS (Quality of Service)?',
            options: ['Managing network performance and prioritization', 'Network quality measurement', 'Service quality rating', 'Query Operating System'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 3,
        name: 'Advanced',
        questions: [
          {
            question: 'What is BGP?',
            options: ['Border Gateway Protocol for inter-domain routing', 'Basic Gateway Protocol', 'Border Group Protocol', 'Big Gateway Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is OSPF?',
            options: ['Open Shortest Path First routing', 'Open System Protocol Framework', 'Operating System Path Framework', 'Open Service Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is IPv6?',
            options: ['Next generation IP with 128-bit addresses', 'Improved IPv5', 'Internet Protocol version 6', 'Extended IPv4'],
            correctIndex: 0,
          },
          {
            question: 'What is VLAN?',
            options: ['Virtual Local Area Network', 'Virtual LAN configuration', 'Variable LAN', 'Virtual Link Network'],
            correctIndex: 0,
          },
          {
            question: 'What is multicast?',
            options: ['Sending data to multiple recipients', 'Multiple transmissions', 'Multiple connections', 'Multi-channel broadcast'],
            correctIndex: 0,
          },
          {
            question: 'What is load balancing?',
            options: ['Distributing network traffic across servers', 'Balancing server load', 'Equalizing connections', 'Server optimization'],
            correctIndex: 0,
          },
          {
            question: 'What is DDoS attack?',
            options: ['Overwhelming server with traffic', 'Data deletion attack', 'Database attack', 'Disk damage'],
            correctIndex: 0,
          },
          {
            question: 'What is ARP (Address Resolution Protocol)?',
            options: ['Maps IP addresses to MAC addresses', 'Address Router Protocol', 'Automatic Routing Protocol', 'Address Record Protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is ICMP?',
            options: ['Internet Control Message Protocol for diagnostics', 'Internet Connection Management', 'Internal Control Message', 'Internet Control Module'],
            correctIndex: 0,
          },
          {
            question: 'What is MPLS?',
            options: ['Multiprotocol Label Switching for routing', 'Multiple Protocol Layer System', 'Multipath Label Switch', 'Multiple Protocol Link Service'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 4,
        name: 'Expert',
        questions: [
          {
            question: 'What is SDN (Software-Defined Networking)?',
            options: ['Network controlled by software', 'Server Distribution Network', 'Secure Data Network', 'Standard Network Design'],
            correctIndex: 0,
          },
          {
            question: 'What is network slicing?',
            options: ['Dividing network into virtual networks', 'Cutting network connections', 'Network segmentation tool', 'Network splitting'],
            correctIndex: 0,
          },
          {
            question: 'What is 5G technology?',
            options: ['Fifth generation mobile technology', 'Fast network generation', 'Future generation', 'Fiber generation'],
            correctIndex: 0,
          },
          {
            question: 'What is edge computing?',
            options: ['Processing data near source instead of cloud', 'Processing at network edge', 'Edge device computing', 'External computing'],
            correctIndex: 0,
          },
          {
            question: 'What is network orchestration?',
            options: ['Automated management of network resources', 'Network organization', 'Coordinating networks', 'Network automation'],
            correctIndex: 0,
          },
          {
            question: 'What is chaos engineering in networking?',
            options: ['Testing system resilience by inducing failures', 'Creating chaos', 'Breaking networks', 'Disruptive testing'],
            correctIndex: 0,
          },
          {
            question: 'What is network virtualization?',
            options: ['Creating virtual networks on physical infrastructure', 'Virtual network simulation', 'Simulating networks', 'Network abstraction'],
            correctIndex: 0,
          },
          {
            question: 'What is zero-trust security?',
            options: ['Never trust, always verify', 'No security model', 'Trust everything', 'Zero authentication'],
            correctIndex: 0,
          },
          {
            question: 'What is network telemetry?',
            options: ['Collecting network performance data', 'Network monitoring', 'Data transmission', 'Network statistics'],
            correctIndex: 0,
          },
          {
            question: 'What is intent-based networking?',
            options: ['Network configured by desired outcomes', 'Intent routing', 'Purpose-based network', 'Goal-oriented networking'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Database Fortress',
    emoji: '🏰',
    color: '#d084f0',
    levels: [
      {
        num: 1,
        name: 'Fundamentals',
        questions: [
          {
            question: 'What is a database?',
            options: ['Organized collection of structured data', 'Large file storage', 'Computer memory', 'Backup system'],
            correctIndex: 0,
          },
          {
            question: 'What is SQL?',
            options: ['Structured Query Language', 'System Query Logic', 'Sequential Quality Language', 'Storage Query Language'],
            correctIndex: 0,
          },
          {
            question: 'What is a table in databases?',
            options: ['Collection of rows and columns', 'Physical table', 'Memory location', 'File format'],
            correctIndex: 0,
          },
          {
            question: 'What is a primary key?',
            options: ['Unique identifier for each record', 'Main password', 'Access key', 'Security key'],
            correctIndex: 0,
          },
          {
            question: 'What is a foreign key?',
            options: ['Reference to primary key in another table', 'External password', 'Backup key', 'Secondary password'],
            correctIndex: 0,
          },
          {
            question: 'What is an index in database?',
            options: ['Structure for faster data lookup', 'Table of contents', 'Numbering system', 'Reference list'],
            correctIndex: 0,
          },
          {
            question: 'What is normalization?',
            options: ['Organizing data to reduce redundancy', 'Making data normal', 'Data standardization', 'Data formatting'],
            correctIndex: 0,
          },
          {
            question: 'What are ACID properties?',
            options: ['Atomicity, Consistency, Isolation, Durability', 'Attributes, Classes, Information, Data', 'Authenticity, Confidentiality, Integrity', 'Accuracy, Clarity, Integration, Distribution'],
            correctIndex: 0,
          },
          {
            question: 'What is a transaction?',
            options: ['Set of operations executed as atomic unit', 'Business transaction', 'Data transfer', 'Money transaction'],
            correctIndex: 0,
          },
          {
            question: 'What is backup?',
            options: ['Copy of data for recovery', 'Previous version', 'Data archive', 'Safety copy'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 2,
        name: 'Intermediate',
        questions: [
          {
            question: 'What is a JOIN operation?',
            options: ['Combining rows from multiple tables', 'Joining tables together', 'Merging data', 'Connecting databases'],
            correctIndex: 0,
          },
          {
            question: 'What is a view in database?',
            options: ['Virtual table based on query result', 'Display window', 'User interface', 'Data display'],
            correctIndex: 0,
          },
          {
            question: 'What is a stored procedure?',
            options: ['Precompiled SQL code stored in database', 'Stored process', 'Saved query', 'Backup procedure'],
            correctIndex: 0,
          },
          {
            question: 'What is a trigger?',
            options: ['Code automatically executed on specific event', 'Warning system', 'Alert mechanism', 'Event notification'],
            correctIndex: 0,
          },
          {
            question: 'What is denormalization?',
            options: ['Intentionally introducing redundancy for performance', 'Removing normalization', 'Data duplication', 'Reverse normalization'],
            correctIndex: 0,
          },
          {
            question: 'What is a cursor?',
            options: ['Controls iteration through query results', 'Mouse pointer', 'Selection tool', 'Navigation control'],
            correctIndex: 0,
          },
          {
            question: 'What is replication?',
            options: ['Copying data across databases for redundancy', 'Data duplication', 'Backup copy', 'Data synchronization'],
            correctIndex: 0,
          },
          {
            question: 'What is sharding?',
            options: ['Distributing data across multiple databases', 'Breaking data', 'Data splitting', 'Data distribution'],
            correctIndex: 0,
          },
          {
            question: 'What is a connection pool?',
            options: ['Reusable set of database connections', 'Swimming pool of connections', 'Connection management', 'Link pool'],
            correctIndex: 0,
          },
          {
            question: 'What is ORM?',
            options: ['Object-Relational Mapping', 'Object Record Management', 'Organized Relationship Management', 'Optimized Record Management'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 3,
        name: 'Advanced',
        questions: [
          {
            question: 'What is eventual consistency?',
            options: ['System becomes consistent over time', 'Immediate consistency', 'Strong consistency', 'Weak consistency'],
            correctIndex: 0,
          },
          {
            question: 'What is MVCC (Multi-Version Concurrency Control)?',
            options: ['Managing concurrent access with multiple versions', 'Version control system', 'Multi-version management', 'Concurrent access control'],
            correctIndex: 0,
          },
          {
            question: 'What is a deadlock?',
            options: ['Two transactions waiting for each other', 'System lock', 'Database freeze', 'Access denial'],
            correctIndex: 0,
          },
          {
            question: 'What is query optimization?',
            options: ['Making queries run faster and efficiently', 'Query improvement', 'Performance tuning', 'Speed enhancement'],
            correctIndex: 0,
          },
          {
            question: 'What is partitioning?',
            options: ['Dividing table into smaller parts', 'Disk partitioning', 'Data division', 'Table splitting'],
            correctIndex: 0,
          },
          {
            question: 'What is columnar storage?',
            options: ['Storing data by columns instead of rows', 'Column-based storage', 'Vertical storage', 'Column management'],
            correctIndex: 0,
          },
          {
            question: 'What is bitmap index?',
            options: ['Index using bitmap for fast querying', 'Image index', 'Binary index', 'Bit storage'],
            correctIndex: 0,
          },
          {
            question: 'What is CAP theorem?',
            options: ['Consistency, Availability, Partition tolerance trade-off', 'Capacity theorem', 'Capability theorem', 'Comparison theorem'],
            correctIndex: 0,
          },
          {
            question: 'What is write-ahead logging?',
            options: ['Writing changes to log before applying', 'Logging system', 'Change tracking', 'Data journaling'],
            correctIndex: 0,
          },
          {
            question: 'What is bloom filter in databases?',
            options: ['Probabilistic data structure for membership test', 'Filtering tool', 'Data filter', 'Search filter'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 4,
        name: 'Expert',
        questions: [
          {
            question: 'What is distributed consensus?',
            options: ['Agreement among distributed nodes', 'Consensus algorithm', 'Node agreement', 'Distributed agreement'],
            correctIndex: 0,
          },
          {
            question: 'What is RAFT consensus algorithm?',
            options: ['Algorithm for distributed consensus', 'Data agreement protocol', 'Node coordination', 'Distributed protocol'],
            correctIndex: 0,
          },
          {
            question: 'What is time-series database?',
            options: ['Database optimized for time-stamped data', 'Historical database', 'Time tracking', 'Temporal database'],
            correctIndex: 0,
          },
          {
            question: 'What is graph database?',
            options: ['Database optimized for relationships', 'Network database', 'Connection database', 'Link database'],
            correctIndex: 0,
          },
          {
            question: 'What is LSM tree?',
            options: ['Log-Structured Merge tree for write optimization', 'Tree structure', 'Data tree', 'Merge tree'],
            correctIndex: 0,
          },
          {
            question: 'What is CQRS pattern?',
            options: ['Command Query Responsibility Segregation', 'Complex Query Response System', 'Command Response System', 'Query Command System'],
            correctIndex: 0,
          },
          {
            question: 'What is event sourcing?',
            options: ['Storing all changes as immutable events', 'Event tracking', 'Source events', 'Change logging'],
            correctIndex: 0,
          },
          {
            question: 'What is WAL (Write-Ahead Log)?',
            options: ['Log technique ensuring durability', 'Logging system', 'Writing system', 'Data log'],
            correctIndex: 0,
          },
          {
            question: 'What is vacuum in databases?',
            options: ['Cleanup process removing dead rows', 'Database cleaning', 'Maintenance operation', 'Data cleanup'],
            correctIndex: 0,
          },
          {
            question: 'What is row-based vs column-based storage?',
            options: ['Rows store together vs columns together', 'Data organization', 'Storage method', 'Format difference'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Cloud Castle',
    emoji: '☁️',
    color: '#fbbf24',
    levels: [
      {
        num: 1,
        name: 'Fundamentals',
        questions: [
          {
            question: 'What is cloud computing?',
            options: ['On-demand computing resources over internet', 'Storing files in clouds', 'Weather computing', 'High altitude computing'],
            correctIndex: 0,
          },
          {
            question: 'What is IaaS?',
            options: ['Infrastructure as a Service', 'Internet as a Service', 'Information as a Service', 'Integration as a Service'],
            correctIndex: 0,
          },
          {
            question: 'What is PaaS?',
            options: ['Platform as a Service', 'Process as a Service', 'Provider as a Service', 'Package as a Service'],
            correctIndex: 0,
          },
          {
            question: 'What is SaaS?',
            options: ['Software as a Service', 'Server as a Service', 'Storage as a Service', 'System as a Service'],
            correctIndex: 0,
          },
          {
            question: 'What is public cloud?',
            options: ['Services available to general public', 'Open to everyone', 'Free cloud', 'Shared resources'],
            correctIndex: 0,
          },
          {
            question: 'What is private cloud?',
            options: ['Cloud exclusive to organization', 'Personal cloud', 'Individual cloud', 'Closed cloud'],
            correctIndex: 0,
          },
          {
            question: 'What is hybrid cloud?',
            options: ['Combination of public and private cloud', 'Mixed cloud', 'Blended cloud', 'Integrated cloud'],
            correctIndex: 0,
          },
          {
            question: 'What is a virtual machine?',
            options: ['Software-based computer system', 'Physical machine', 'Computing device', 'Hardware system'],
            correctIndex: 0,
          },
          {
            question: 'What is containerization?',
            options: ['Lightweight virtualization packaging app', 'Shipping containers', 'Data containers', 'Package format'],
            correctIndex: 0,
          },
          {
            question: 'What is scalability in cloud?',
            options: ['Ability to increase resources on demand', 'Scale measurement', 'Size increase', 'Capacity expansion'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 2,
        name: 'Intermediate',
        questions: [
          {
            question: 'What is Docker?',
            options: ['Containerization platform', 'Shipping company', 'Container service', 'Software tool'],
            correctIndex: 0,
          },
          {
            question: 'What is Kubernetes?',
            options: ['Container orchestration platform', 'Containerization tool', 'Deployment tool', 'Scheduling system'],
            correctIndex: 0,
          },
          {
            question: 'What is microservices?',
            options: ['Small independent services working together', 'Small services', 'Service architecture', 'Distributed services'],
            correctIndex: 0,
          },
          {
            question: 'What is serverless computing?',
            options: ['Execute code without managing servers', 'No servers', 'Cloud functions', 'Function as a Service'],
            correctIndex: 0,
          },
          {
            question: 'What is auto-scaling?',
            options: ['Automatically adjusting resources based on demand', 'Automatic resizing', 'Dynamic scaling', 'Self-scaling'],
            correctIndex: 0,
          },
          {
            question: 'What is load balancing in cloud?',
            options: ['Distributing traffic across servers', 'Balancing load', 'Traffic distribution', 'Server balancing'],
            correctIndex: 0,
          },
          {
            question: 'What is CDN (Content Delivery Network)?',
            options: ['Network of distributed servers for content', 'Distribution network', 'Content network', 'Delivery system'],
            correctIndex: 0,
          },
          {
            question: 'What is backup and disaster recovery?',
            options: ['Data protection and recovery procedures', 'Safety systems', 'Emergency response', 'Data protection'],
            correctIndex: 0,
          },
          {
            question: 'What is multi-tenancy?',
            options: ['Single instance serving multiple customers', 'Multiple users', 'Shared resources', 'Multi-user system'],
            correctIndex: 0,
          },
          {
            question: 'What is elasticity?',
            options: ['Ability to grow and shrink resources quickly', 'Flexibility', 'Resource adaptation', 'Dynamic capacity'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 3,
        name: 'Advanced',
        questions: [
          {
            question: 'What is service mesh?',
            options: ['Infrastructure for service-to-service communication', 'Network mesh', 'Service network', 'Communication layer'],
            correctIndex: 0,
          },
          {
            question: 'What is CI/CD?',
            options: ['Continuous Integration/Continuous Deployment', 'Code Improvement/Code Development', 'Cloud Integration/Cloud Deployment', 'Continuous Code Development'],
            correctIndex: 0,
          },
          {
            question: 'What is Infrastructure as Code?',
            options: ['Managing infrastructure through code', 'Code infrastructure', 'Infrastructure coding', 'Code-based management'],
            correctIndex: 0,
          },
          {
            question: 'What is multi-cloud strategy?',
            options: ['Using multiple cloud providers', 'Many clouds', 'Cloud selection', 'Provider diversity'],
            correctIndex: 0,
          },
          {
            question: 'What is edge computing in cloud?',
            options: ['Processing near data source', 'Cloud edges', 'Network edges', 'Boundary computing'],
            correctIndex: 0,
          },
          {
            question: 'What is cloud-native application?',
            options: ['App designed for cloud environment', 'Cloud app', 'Web application', 'Distributed app'],
            correctIndex: 0,
          },
          {
            question: 'What is API gateway?',
            options: ['Entry point for API requests', 'API management', 'Request handler', 'Service gateway'],
            correctIndex: 0,
          },
          {
            question: 'What is observability?',
            options: ['Ability to understand system from outputs', 'Monitoring system', 'System visibility', 'Performance tracking'],
            correctIndex: 0,
          },
          {
            question: 'What is cost optimization?',
            options: ['Reducing cloud spending efficiently', 'Cost reduction', 'Budget optimization', 'Expense management'],
            correctIndex: 0,
          },
          {
            question: 'What is chaos engineering?',
            options: ['Intentionally breaking systems to find weaknesses', 'Causing chaos', 'Testing failure', 'Failure simulation'],
            correctIndex: 0,
          },
        ],
      },
      {
        num: 4,
        name: 'Expert',
        questions: [
          {
            question: 'What is service discovery?',
            options: ['Dynamic detection of available services', 'Service finding', 'Service location', 'Service registration'],
            correctIndex: 0,
          },
          {
            question: 'What is distributed tracing?',
            options: ['Following requests across services', 'Request tracing', 'Service tracking', 'Call tracing'],
            correctIndex: 0,
          },
          {
            question: 'What is circuit breaker pattern?',
            options: ['Preventing cascading failures', 'Failure prevention', 'Service protection', 'Error handling'],
            correctIndex: 0,
          },
          {
            question: 'What is canary deployment?',
            options: ['Rolling out to small user percentage first', 'Gradual deployment', 'Testing deployment', 'Phased release'],
            correctIndex: 0,
          },
          {
            question: 'What is service level agreement (SLA)?',
            options: ['Contract guaranteeing service availability', 'Service agreement', 'Performance guarantee', 'Service contract'],
            correctIndex: 0,
          },
          {
            question: 'What is FinOps?',
            options: ['Financial operations for cloud costs', 'Financial management', 'Cost management', 'Budget planning'],
            correctIndex: 0,
          },
          {
            question: 'What is GitOps?',
            options: ['Using Git for infrastructure management', 'Git operations', 'Version control ops', 'Code-driven ops'],
            correctIndex: 0,
          },
          {
            question: 'What is blue-green deployment?',
            options: ['Running two identical production environments', 'Two environments', 'Deployment strategy', 'Release strategy'],
            correctIndex: 0,
          },
          {
            question: 'What is security group in cloud?',
            options: ['Virtual firewall controlling traffic', 'User group', 'Access group', 'Permission group'],
            correctIndex: 0,
          },
          {
            question: 'What is zero-trust security in cloud?',
            options: ['Never trust, always verify every access', 'No trust model', 'Trust nothing', 'Complete verification'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
];
