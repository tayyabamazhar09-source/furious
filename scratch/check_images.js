
const images = [
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1603584173870-7f23fda61b7a?auto=format&fit=crop&q=80&w=2070'
];

async function checkImages() {
    for (const url of images) {
        try {
            const response = await fetch(url, { method: 'HEAD' });
            console.log(`${url} -> ${response.status}`);
        } catch (e) {
            console.log(`${url} -> FAILED (${e.message})`);
        }
    }
}

// Since I'm running in a script, I'll use node-fetch or similar if available, 
// but I can just use a shell command with curl for each.
