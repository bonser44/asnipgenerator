/**
 * Convert IP address string to 32-bit integer
 */
export function ipToInt(ip: string): number {
    const parts = ip.split('.').map(Number);
    return (parts[0] << 24) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}

/**
 * Convert 32-bit integer to IP address string
 */
export function intToIp(int: number): string {
    return [
        (int >>> 24) & 0xff,
        (int >>> 16) & 0xff,
        (int >>> 8) & 0xff,
        int & 0xff,
    ].join('.');
}

/**
 * Parse CIDR notation (e.g., "192.168.1.0/24") into network address and prefix length
 */
export function parseCidr(cidr: string): { network: number; prefixLength: number } {
    const [ip, prefix] = cidr.split('/');
    return {
        network: ipToInt(ip),
        prefixLength: parseInt(prefix, 10),
    };
}

/**
 * Calculate network mask from prefix length
 */
export function prefixToMask(prefixLength: number): number {
    return (0xffffffff << (32 - prefixLength)) >>> 0;
}

/**
 * Split a CIDR block into smaller subnets
 * @param cidr - Original CIDR block (e.g., "192.168.1.0/24")
 * @param newPrefixLength - New prefix length for subnets (must be larger than original)
 * @returns Array of subnet CIDR strings
 */
export function splitCidr(cidr: string, newPrefixLength: number): string[] {
    const { network, prefixLength } = parseCidr(cidr);

    // Validate new prefix length
    if (newPrefixLength <= prefixLength) {
        throw new Error('New prefix length must be larger than the original');
    }

    if (newPrefixLength > 32) {
        throw new Error('Prefix length cannot exceed 32');
    }

    const subnets: string[] = [];
    const subnetCount = Math.pow(2, newPrefixLength - prefixLength);
    const subnetSize = Math.pow(2, 32 - newPrefixLength);

    for (let i = 0; i < subnetCount; i++) {
        const subnetNetwork = network + i * subnetSize;
        subnets.push(`${intToIp(subnetNetwork)}/${newPrefixLength}`);
    }

    return subnets;
}

/**
 * Get information about a CIDR block
 */
export function getCidrInfo(cidr: string): {
    network: string;
    broadcast: string;
    firstHost: string;
    lastHost: string;
    totalHosts: number;
    usableHosts: number;
    prefixLength: number;
} {
    const { network, prefixLength } = parseCidr(cidr);
    const mask = prefixToMask(prefixLength);
    const hostBits = 32 - prefixLength;
    const totalHosts = Math.pow(2, hostBits);
    const broadcast = network | (~mask >>> 0);

    return {
        network: intToIp(network),
        broadcast: intToIp(broadcast),
        firstHost: intToIp(network + 1),
        lastHost: intToIp(broadcast - 1),
        totalHosts,
        usableHosts: Math.max(0, totalHosts - 2),
        prefixLength,
    };
}
