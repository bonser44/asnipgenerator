import { NextRequest, NextResponse } from 'next/server';
import { AsnApiResponse, RipeStatPrefixesResponse, RipeStatAsnResponse } from '@/types/ipinfo';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { asn } = body;

        if (!asn) {
            return NextResponse.json(
                { success: false, error: 'AS Number is required' },
                { status: 400 }
            );
        }

        // Clean the ASN input (remove "AS" prefix if present)
        const cleanAsn = asn.toString().replace(/^AS/i, '');

        // Validate ASN format (should be numeric)
        if (!/^\d+$/.test(cleanAsn)) {
            return NextResponse.json(
                { success: false, error: 'Invalid AS Number format. Please enter a valid number.' },
                { status: 400 }
            );
        }

        console.log(`Fetching data for AS${cleanAsn} from RIPEstat API`);

        // Call RIPEstat API for announced prefixes
        const prefixesUrl = `https://stat.ripe.net/data/announced-prefixes/data.json?resource=AS${cleanAsn}`;
        const prefixesResponse = await fetch(prefixesUrl, {
            headers: {
                'User-Agent': 'ASN-IP-Blocker/1.0',
            },
        });

        if (!prefixesResponse.ok) {
            if (prefixesResponse.status === 404) {
                return NextResponse.json(
                    { success: false, error: `AS${cleanAsn} not found. Please check the AS Number.` },
                    { status: 404 }
                );
            }

            if (prefixesResponse.status === 429) {
                return NextResponse.json(
                    { success: false, error: 'Rate limit exceeded. Please try again later.' },
                    { status: 429 }
                );
            }

            throw new Error(`RIPEstat API error: ${prefixesResponse.status}`);
        }

        const prefixesData: RipeStatPrefixesResponse = await prefixesResponse.json();

        if (prefixesData.status !== 'ok' || prefixesData.data_call_status !== 'supported') {
            return NextResponse.json(
                { success: false, error: `AS${cleanAsn} not found or data unavailable.` },
                { status: 404 }
            );
        }

        // Call RIPEstat API for ASN overview
        const asnUrl = `https://stat.ripe.net/data/as-overview/data.json?resource=AS${cleanAsn}`;
        const asnResponse = await fetch(asnUrl, {
            headers: {
                'User-Agent': 'ASN-IP-Blocker/1.0',
            },
        });

        let asnName = 'N/A';
        let country = 'N/A';

        if (asnResponse.ok) {
            const asnData: RipeStatAsnResponse = await asnResponse.json();
            if (asnData.status === 'ok') {
                asnName = asnData.data.holder || asnData.data.block?.name || 'N/A';
                // RIPEstat doesn't provide country directly, extract from holder if possible
                country = 'N/A';
            }
        }

        // Separate IPv4 and IPv6 prefixes
        const allPrefixes = prefixesData.data.prefixes.map(p => p.prefix);
        const prefixes = allPrefixes.filter(p => !p.includes(':'));  // IPv4
        const prefixes6 = allPrefixes.filter(p => p.includes(':'));  // IPv6

        const result: AsnApiResponse = {
            success: true,
            data: {
                asn: `AS${cleanAsn}`,
                name: asnName,
                country: country,
                domain: 'N/A',
                prefixes,
                prefixes6,
            },
        };

        console.log(`Successfully fetched AS${cleanAsn}: ${prefixes.length} IPv4, ${prefixes6.length} IPv6 prefixes`);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching ASN data:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Failed to fetch ASN data. Please try again.'
            },
            { status: 500 }
        );
    }
}
