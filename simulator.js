async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function calculateHash(blockNum) {
    const data = document.getElementById(`data${blockNum}`).value;
    const prevHash = document.getElementById(`prevHash${blockNum}`).value;
    const nonce = document.getElementById(`nonce${blockNum}`).value;
    
    const blockString = `${data}${prevHash}${nonce}`;
    return await sha256(blockString);
}

async function mineBlock(blockNum) {
    const button = event.target;
    button.disabled = true;
    button.textContent = '⛏️ Mining...';
    
    const data = document.getElementById(`data${blockNum}`).value;
    const prevHash = document.getElementById(`prevHash${blockNum}`).value;
    let nonce = 0;
    let hash = '';
    
    while (!hash.startsWith('00')) {
        nonce++;
        const blockString = `${data}${prevHash}${nonce}`;
        hash = await sha256(blockString);
        
        if (nonce % 1000 === 0) {
            await new Promise(resolve => setTimeout(resolve, 0));
        }
    }
    
    document.getElementById(`nonce${blockNum}`).value = nonce;
    document.getElementById(`hash${blockNum}`).value = hash;
    
    updateBlockStatus(blockNum, true);
    
    if (blockNum === 1) {
        document.getElementById('prevHash2').value = hash;
        await validateBlock(2);
    }
    
    button.disabled = false;
    button.textContent = '⛏️ Mine Block';
}

async function updateBlockStatus(blockNum, isValid) {
    const block = document.getElementById(`block${blockNum}`);
    const status = document.getElementById(`status${blockNum}`);
    
    if (isValid) {
        block.classList.add('valid');
        block.classList.remove('invalid');
        status.textContent = '✓ Block Valid';
        status.className = 'status valid';
    } else {
        block.classList.add('invalid');
        block.classList.remove('valid');
        status.textContent = '✗ Block Invalid';
        status.className = 'status invalid';
    }
}

async function validateBlock(blockNum) {
    const hash = await calculateHash(blockNum);
    const storedHash = document.getElementById(`hash${blockNum}`).value;
    
    if (storedHash && hash === storedHash && hash.startsWith('00')) {
        updateBlockStatus(blockNum, true);
    } else if (storedHash) {
        updateBlockStatus(blockNum, false);
    }
}

document.getElementById('data1').addEventListener('input', async () => {
    await validateBlock(1);
    if (document.getElementById('hash2').value) {
        await validateBlock(2);
    }
});

document.getElementById('data2').addEventListener('input', async () => {
    await validateBlock(2);
});

window.onload = async () => {
    await mineBlock(1);
};
