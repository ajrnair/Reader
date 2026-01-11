// Popup script

document.addEventListener('DOMContentLoaded', function() {
    const saveBtn = document.getElementById('saveBtn');
    const openReaderBtn = document.getElementById('openReaderBtn');
    const status = document.getElementById('status');

    saveBtn.addEventListener('click', function() {
        // Trigger save command
        safari.extension.globalPage.contentWindow.readerBackground.handleCommand({
            command: 'save-page'
        });

        showStatus('Saving article...', 'success');

        setTimeout(() => {
            showStatus('Article saved!', 'success');
            setTimeout(() => {
                hideStatus();
            }, 2000);
        }, 1000);
    });

    openReaderBtn.addEventListener('click', function() {
        const readerURL = safari.extension.baseURI + 'reader.html';
        safari.application.activeBrowserWindow.openTab().url = readerURL;
        safari.self.hide();
    });

    function showStatus(message, type) {
        status.textContent = message;
        status.className = `status ${type}`;
    }

    function hideStatus() {
        status.className = 'status';
    }
});
