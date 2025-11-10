import { IdentityClient, DisplayableIdentity } from '@bsv/sdk'

const identityClient = new IdentityClient()

/**
 * Resolves a DisplayableIdentity by identity key.
 * 
 * @param identityKey - the ID key to resolve
 * @returns - a DisplayableIdentity object if resolution succeeds
 */

export async function resolveIdentityByKey(identityKey: string): Promise<DisplayableIdentity | null> {
    console.log('[resolveIdentityByKey] Looking up the ID key:', identityKey)

    try {
        const results = await identityClient.resolveByIdentityKey({ identityKey })
        console.log('[resolveIdentityByKey] Results:', results)
        return results.length > 0 ? results[0] : null
    }   catch (err) {
        console.error('[resolveIdentityByKey] Failed to resolve by key:', err)
        return null
    }
}

/**
 * Searches for DisplayableIdentities base on a partial name/email/username/etc.
 * 
 * @param searchTerm The attribute term to match against any identity fields
 * @returns An array of DisplayableIdentity matches
 */
export async function searchIdentities(searchTerm: string): Promise<DisplayableIdentity[]> {
    console.log('[searchIdentities] Searching with term:', searchTerm)

    try {
        const results = await identityClient.resolveByAttributes({ attributes: { any: searchTerm } })
        console.log('[searchIdentities] Raw results:', results)
    
    const lowercaseTerm = searchTerm.toLowerCase()

    const filtered = results.filter(res => {
        const id = res as DisplayableIdentity & { name?: string; email?: string; username?: string } // account for fields returned
        return [id.name, id.username, id.email]
            .filter((field): field is string => Boolean(field))  // Type Guard lesson
            .some(field => field.toLowerCase().includes(lowercaseTerm))
    })

    const unique = Array.from(
        new Map(filtered.map(r => [r.identityKey, r])).values()
    )

    console.log('[searchIdentities] Filterd results:', unique)
    // TODO: Enahnce search to filter on name, username, and email
    // - Filter results to match lowercaseTerm against res.name, res.username, and res.email
    // - Handle optional fields useing ?. and .filter(Boolean) to exclude undefined/null
    // - Use .some() to check if any field includes lowercaseTerm
    // - Maintain deduplication by identityKey in the unique array
    
    return unique
    }   catch (err) {
        console.error('[searchIdentities] Failed to search identities:', err)
        return []
    }
}