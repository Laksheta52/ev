import torch
import torch.nn as nn

class SoHPredictor(nn.Module):
    def __init__(self, input_dim=7):
        super(SoHPredictor, self).__init__()
        self.cnn = nn.Sequential(
            nn.Conv1d(1, 32, kernel_size=3, padding=1),
            nn.ReLU(),
            nn.Conv1d(32, 64, kernel_size=3, padding=1),
            nn.ReLU(),
            nn.AdaptiveAvgPool1d(1)
        )
        
        self.transformer = nn.TransformerEncoder(
            nn.TransformerEncoderLayer(d_model=64, nhead=4, dim_feedforward=128),
            num_layers=2
        )
        
        self.fc = nn.Sequential(
            nn.Linear(64, 32),
            nn.ReLU(),
            nn.Linear(32, 1),
            nn.Sigmoid()
        )
        
    def forward(self, x):
        # x shape: (batch_size, 1, input_dim)
        cnn_out = self.cnn(x)  # (batch_size, 64, 1)
        cnn_out = cnn_out.squeeze(-1)  # (batch_size, 64)
        
        # Transformer expects (seq_len, batch_size, d_model)
        transformer_input = cnn_out.unsqueeze(0)  # (1, batch_size, 64)
        transformer_out = self.transformer(transformer_input)  # (1, batch_size, 64)
        transformer_out = transformer_out.squeeze(0)  # (batch_size, 64)
        
        # Final prediction
        output = self.fc(transformer_out)  # (batch_size, 1)
        return output.squeeze(-1) * 100  # Scale to 0-100 range