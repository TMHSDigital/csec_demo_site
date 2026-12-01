// Tool categories: the single place to add or rename one.
// Filter buttons, card labels, and icons are all generated from this.
const categories = {
  network: { label: "Network Analysis", icon: "🌐" },
  forensics: { label: "Forensics", icon: "🕵️" },
  pentest: { label: "Penetration Testing", icon: "🛡️" }
};

// Sample data for cybersecurity tools
const toolsData = [
  {
    id: "nmap",
    name: "Nmap",
    category: "network",
    description: "Nmap (Network Mapper) is a free and open-source utility for network discovery and security auditing. It uses raw IP packets to determine what hosts are available on the network, what services they are offering, what operating systems they are running, and more.",
    installCommand: "sudo apt install nmap  # Debian/Ubuntu\nsudo dnf install nmap  # Fedora/RHEL\nbrew install nmap      # macOS",
    usageExample: "# Basic network scan\nnmap 192.168.1.0/24\n\n# Aggressive scan with OS detection\nnmap -A 192.168.1.1\n\n# Scan specific ports\nnmap -p 22,80,443 example.com\n\n# Practice target provided by the Nmap project\nnmap -A scanme.nmap.org",
    documentationUrl: "https://nmap.org/docs.html"
  },
  {
    id: "wireshark",
    name: "Wireshark",
    category: "network",
    description: "Wireshark is the world's foremost network protocol analyzer. It lets you capture and interactively browse the traffic running on a computer network. It is the de facto standard across many industries and educational institutions.",
    installCommand: "sudo apt install wireshark  # Debian/Ubuntu\nsudo dnf install wireshark  # Fedora/RHEL\nbrew install --cask wireshark  # macOS",
    usageExample: "# Launch Wireshark GUI\nwireshark\n\n# Capture packets on interface eth0\ntshark -i eth0\n\n# Capture and save to file\ntshark -i eth0 -w capture.pcap",
    documentationUrl: "https://www.wireshark.org/docs/"
  },
  {
    id: "metasploit",
    name: "Metasploit Framework",
    category: "pentest",
    description: "The Metasploit Framework is a powerful open-source platform for developing, testing, and executing exploits. It provides a complete environment for penetration testing and exploit development.",
    installCommand: "sudo apt install metasploit-framework  # Debian/Ubuntu\nsudo dnf install metasploit-framework  # Fedora/RHEL\nbrew install metasploit  # macOS",
    usageExample: "# Start Metasploit console\nmsfconsole\n\n# Search for exploits\nmsf> search apache\n\n# Use a specific exploit\nmsf> use exploit/multi/http/apache_mod_cgi_bash_env_exec",
    documentationUrl: "https://docs.metasploit.com/"
  },
  {
    id: "volatility",
    name: "Volatility",
    category: "forensics",
    description: "Volatility is an open-source memory forensics framework for incident response and malware analysis. It's used for extracting digital artifacts from volatile memory (RAM) samples.",
    installCommand: "pip install volatility3  # Installs the 'vol' command\n\n# Or from source\ngit clone https://github.com/volatilityfoundation/volatility3.git\ncd volatility3\npip install .",
    usageExample: "# List available plugins\nvol -h\n\n# Identify the OS (Volatility 3 needs no profile)\nvol -f memory.dmp windows.info\n\n# List running processes\nvol -f memory.dmp windows.pslist",
    documentationUrl: "https://volatility3.readthedocs.io/en/latest/"
  },
  {
    id: "burpsuite",
    name: "Burp Suite",
    category: "pentest",
    description: "Burp Suite is an integrated platform for performing security testing of web applications. Its various tools work seamlessly together to support the entire testing process, from initial mapping to analysis of web applications.",
    installCommand: "# Download from official website\n# https://portswigger.net/burp/communitydownload\n\n# Kali Linux\nsudo apt install burpsuite",
    usageExample: "# Launch Burp Suite\njava -jar burpsuite_community.jar\n\n# Configure browser to use proxy\n# Set proxy to 127.0.0.1:8080 in browser settings\n\n# Practice manually on this site's test page\n# Add the site to your scope in Target settings",
    documentationUrl: "https://portswigger.net/burp/documentation"
  },
  {
    id: "autopsy",
    name: "Autopsy",
    category: "forensics",
    description: "Autopsy is a digital forensics platform and graphical interface to The Sleuth Kit and other digital forensics tools. It is used by law enforcement, military, and corporate examiners to investigate what happened on a computer.",
    installCommand: "# Download from official website\n# https://www.autopsy.com/download/\n\n# Debian/Ubuntu\nsudo apt install autopsy",
    usageExample: "# Launch Autopsy\nautopsy\n\n# Create a new case\n# Follow GUI instructions to add data sources",
    documentationUrl: "https://sleuthkit.org/autopsy/docs/user-docs/latest/"
  },
  {
    id: "owasp-zap",
    name: "OWASP ZAP",
    category: "pentest",
    description: "OWASP Zed Attack Proxy (ZAP) is a free, open-source penetration testing tool being maintained by the Open Web Application Security Project. ZAP is designed specifically for testing web applications and is both flexible and extensible.",
    installCommand: "# Download from official website\n# https://www.zaproxy.org/download/\n\n# Kali Linux\nsudo apt install zaproxy\n\n# Using Docker\ndocker pull zaproxy/zap-stable",
    usageExample: "# Launch ZAP\nzaproxy\n\n# Passive baseline scan with Docker\n# Only scan a local copy or a lab you own, never a hosted site\ndocker run --rm -t --add-host=host.docker.internal:host-gateway zaproxy/zap-stable zap-baseline.py -t http://host.docker.internal:8000\n\n# Full (active) scan of the local copy\ndocker run --rm -t --add-host=host.docker.internal:host-gateway zaproxy/zap-stable zap-full-scan.py -t http://host.docker.internal:8000",
    documentationUrl: "https://www.zaproxy.org/docs/"
  }
]; 