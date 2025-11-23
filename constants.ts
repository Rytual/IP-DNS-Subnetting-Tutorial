import { Module, ModuleType } from "./types";

export const CURRICULUM: Module[] = [
  {
    id: ModuleType.INTRO,
    title: "1. The Network Layout",
    description: "Understanding how computers talk physically and logically.",
    sections: [
      {
        id: "intro-1",
        title: "What is a Network?",
        content: `Imagine a network like a city. 
        
- **Devices (PCs/Phones)** are the houses.
- **Cables/WiFi** are the driveways.
- **Switches** are the local street intersections connecting neighbors.
- **Routers** are the highway on-ramps connecting your city to the rest of the world.

In this module, we visualize the flow of data packets as 'mail trucks' delivering messages.`,
        visualType: "network-basic"
      }
    ]
  },
  {
    id: ModuleType.IP_ADDRESSING,
    title: "2. IP Addressing",
    description: "The digital postal system. IPv4 structure and classes.",
    sections: [
      {
        id: "ip-1",
        title: "The IP Address",
        content: `An IP address (IPv4) is just 32 bits of 1s and 0s, usually written as four numbers separated by dots (e.g., 192.168.1.1).

**Analogy:**
Think of \`192.168.1.1\` as:
- \`192.168.1\` = **Street Name** (Network ID)
- \`.1\` = **House Number** (Host ID)

The **Subnet Mask** tells us where the Street Name ends and the House Number begins.`,
        visualType: "ip-binary"
      }
    ]
  },
  {
    id: ModuleType.SUBNETTING,
    title: "3. Subnetting Drill",
    description: "Slicing the network pizza. CIDR and Binary math.",
    sections: [
      {
        id: "sub-1",
        title: "The Subnet Mask",
        content: `Subnetting is the art of dividing a large network into smaller, manageable pieces.

A **Subnet Mask** (like 255.255.255.0) works like a filter. 
- **255** (Binary 11111111) means "Look at this part".
- **0** (Binary 00000000) means "Ignore this part, it's for the host".

Slide the CIDR bar in the visualizer to see how the "Pizza" gets sliced into smaller networks.`,
        visualType: "subnet-calc"
      }
    ]
  },
  {
    id: ModuleType.DNS,
    title: "4. DNS (Domain Name System)",
    description: "Translating names to numbers.",
    sections: [
      {
        id: "dns-1",
        title: "The Phonebook of the Internet",
        content: `Computers don't know "google.com". They only know IP addresses (142.250.x.x).
        
DNS is the system that translates human names to IP addresses.

**The Hierarchy:**
1. **You** ask your Resolver (ISP).
2. **Resolver** asks the **Root** (.)
3. **Root** points to **TLD** (.com)
4. **TLD** points to **Authoritative** (google's nameserver)
5. **Authoritative** gives the IP.`,
        visualType: "dns-flow"
      }
    ]
  },
  {
    id: ModuleType.SWITCHING,
    title: "5. Switching & MACs",
    description: "Layer 2 logic. How switches make decisions.",
    sections: [
      {
        id: "sw-1",
        title: "The Smart Sorter",
        content: `A **Switch** operates at Layer 2 (Data Link Layer). It doesn't care about IPs initially; it cares about **MAC Addresses** (Physical Addresses burned into the card).

When a frame enters a switch port, the switch learns the Sender's MAC and writes it to a **MAC Address Table**.
"Oh, Computer A is on Port 1."

Use the visualizer to send frames and populate the table.`,
        visualType: "switch-mac"
      }
    ]
  }
];
